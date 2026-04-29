import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hvuehjntfwbpkvxkptrd.supabase.co';
const supabaseAnonKey = 'sb_publishable_bmZXvt0aVmRebPRXSNI5Hg_qjXTTRbu';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
