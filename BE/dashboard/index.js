import express from 'express';
import supabase from '../db/index.js';
import { authMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// GET /stats (protected)
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    // Fetch user
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('product_key')
      .eq('id', req.id)
      .single();

    if (userError || !user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Fetch user stats
    const { data: stats, error: statsError } = await supabase
      .from('user_stats')
      .select('*')
      .eq('product_key', user.product_key)
      .maybeSingle();

    if (statsError) throw statsError;

    return res.json({ success: true, stats });
  } catch (err) {
    console.error('Dashboard stats error:', err);
    return res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

export default router;
