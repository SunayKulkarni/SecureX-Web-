import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import supabase from '../db/index.js';
import config from '../config.js';
import { authMiddleware } from '../middleware/middleware.js';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();

// Generate random alphanumeric string
function generateRandomString(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Generate product key
function generateProductKey() {
  const randomPart = generateRandomString(11);
  return `Secure-${randomPart}-wipe`;
}

// POST /signup
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  try {
    // Create admin client with service role key to bypass RLS
    const adminSupabase = createClient(
      config.SUPABASE_URL,
      config.SUPABASE_SERVICE_ROLE_KEY
    );

    // Check if email already exists
    const { data: existingUser } = await adminSupabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
  } catch (err) {
    // Single() throws an error if no row found, which is expected
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const productKey = generateProductKey();

    // Create admin client with service role key to bypass RLS
    const adminSupabase = createClient(
      config.SUPABASE_URL,
      config.SUPABASE_SERVICE_ROLE_KEY
    );

    // Insert user using admin client (this bypasses RLS)
    const { data: newUser, error: userError } = await adminSupabase
      .from('users')
      .insert([
        {
          name,
          email,
          password_hash: passwordHash,
          product_key: productKey,
        },
      ])
      .select();

    if (userError) throw userError;

    const userId = newUser[0].id;

    // Insert user_stats
    const { error: statsError } = await adminSupabase
      .from('user_stats')
      .insert([
        {
          id: userId,
          product_key: productKey,
          total_wipes: 0,
          certificates_issued: 0,
        },
      ]);

    if (statsError) throw statsError;

    // Sign JWT
    const token = jwt.sign({ id: userId, email }, config.JWT_SECRET);

    return res.json({ success: true, userId, token });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Signup failed' });
  }
});

// POST /login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, config.JWT_SECRET);

    return res.json({ success: true, userId: user.id, token });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed' });
  }
});

// GET /me (protected)
router.get('/me', authMiddleware, async (req, res) => {
  try {
    // Fetch user
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('id, name, email, product_key')
      .eq('id', req.id)
      .single();

    if (userError || !user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Fetch certificates
    const { data: cert, error: certError } = await supabase
      .from('certificates')
      .select('*')
      .eq('product_key', user.product_key)
      .order('wipe_date', { ascending: false });

    if (certError) throw certError;

    // Fetch user_stats
    const { data: userStats } = await supabase
      .from('user_stats')
      .select('*')
      .eq('product_key', user.product_key)
      .maybeSingle();

    return res.json({ success: true, user, cert: cert || [], userStats });
  } catch (err) {
    console.error('Get user error:', err);
    return res.status(500).json({ message: 'Failed to fetch user data' });
  }
});

export default router;
