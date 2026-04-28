import express from 'express';
import multer from 'multer';
import supabase from '../db/index.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /create
router.post('/create', async (req, res) => {
  const { id, product_key, device_name, capacity, passes, wipe_date, method, hash } = req.body;

  if (!id || !product_key || !device_name || !capacity || !passes || !wipe_date || !method || !hash) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // Check if certificate already exists
    const { data: existing } = await supabase
      .from('certificates')
      .select('id')
      .eq('id', id)
      .single();

    if (existing) {
      return res.status(400).json({ message: 'Certificate with this ID already exists' });
    }
  } catch (err) {
    // Single() throws if no row found, which is expected
  }

  try {
    // Insert certificate
    const { error: certError } = await supabase
      .from('certificates')
      .insert([
        {
          id,
          product_key,
          device_name,
          capacity,
          passes,
          wipe_date,
          method,
          hash,
        },
      ]);

    if (certError) throw certError;

    // Upsert user_stats
    const { data: existingStats } = await supabase
      .from('user_stats')
      .select('*')
      .eq('product_key', product_key)
      .maybeSingle();

    if (existingStats) {
      const { error: updateError } = await supabase
        .from('user_stats')
        .update({
          total_wipes: existingStats.total_wipes + 1,
          certificates_issued: existingStats.certificates_issued + 1,
        })
        .eq('product_key', product_key);

      if (updateError) throw updateError;
    } else {
      const { error: insertError } = await supabase
        .from('user_stats')
        .insert([
          {
            product_key,
            total_wipes: 1,
            certificates_issued: 1,
          },
        ]);

      if (insertError) throw insertError;
    }

    return res.json({ success: true, message: 'Certificate created' });
  } catch (err) {
    console.error('Certificate create error:', err);
    return res.status(500).json({ message: 'Failed to create certificate' });
  }
});

// GET /verify-by-id/:certid
router.get('/verify-by-id/:certid', async (req, res) => {
  const { certid } = req.params;

  try {
    const { data: certificate, error } = await supabase
      .from('certificates')
      .select('*')
      .eq('id', certid)
      .single();

    if (error || !certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    return res.json({ success: true, verified: true, certificate });
  } catch (err) {
    console.error('Certificate verify error:', err);
    return res.status(500).json({ message: 'Failed to verify certificate' });
  }
});

// POST /verify (multipart)
router.post('/verify', upload.single('json_file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file provided' });
  }

  try {
    const fileData = JSON.parse(req.file.buffer.toString('utf-8'));
    const { id, device_name, wipe_date, method, hash } = fileData;

    if (!id || !device_name || !wipe_date || !method || !hash) {
      return res.status(400).json({ message: 'Invalid certificate file format' });
    }

    // Fetch certificate from DB
    const { data: certificate, error } = await supabase
      .from('certificates')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    // Compare fields
    const deviceMatch = certificate.device_name === device_name;
    const dateMatch = new Date(certificate.wipe_date).toISOString() === new Date(wipe_date).toISOString();
    const methodMatch = certificate.method === method;
    const hashMatch = certificate.hash === hash;

    if (deviceMatch && dateMatch && methodMatch && hashMatch) {
      return res.json({ success: true, message: 'Certificate verified successfully' });
    } else {
      return res.status(400).json({ message: 'Certificate data does not match' });
    }
  } catch (err) {
    console.error('Certificate verify error:', err);
    return res.status(500).json({ message: 'Failed to verify certificate' });
  }
});

export default router;
