import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://sweuqjwgmqjerflobdkz.supabase.co';
const supabaseKey = 'sb_publishable_I7jHvMxkERJ4BPMJM7jb8g_24beY-VC';

export const supabase = createClient(supabaseUrl, supabaseKey);
