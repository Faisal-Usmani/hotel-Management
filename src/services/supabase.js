import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://aggpqqlrmfooyplruvsa.supabase.co';
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnZ3BxcWxybWZvb3lwbHJ1dnNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2OTc1NDMsImV4cCI6MjA4NTI3MzU0M30.C-vqUXjIi_kZcnbl-HPw9_1ix1RnKiiqL6klxusPvkc";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;