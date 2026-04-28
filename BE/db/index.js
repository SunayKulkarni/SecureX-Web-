import { createClient } from '@supabase/supabase-js';
import config from '../config.js';

// Service role client (bypasses RLS) - use for backend operations
const supabase = createClient(config.SUPABASE_URL, config.SUPABASE_SERVICE_ROLE_KEY || config.SUPABASE_KEY);

export default supabase;
