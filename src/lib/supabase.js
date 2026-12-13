import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://xgnftuknfziqorstyarh.supabase.co";
const supabaseAnonKey = "sb_publishable_vhYDeIoowUha6XM12zULug_1qdylpJA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);