import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://ptexwsvtfflnsddpsksp.supabase.co';
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0ZXh3c3Z0ZmZsbnNkZHBza3NwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4MjA2MjMsImV4cCI6MjA2ODM5NjYyM30.uWYuGXiBBnj5w3sYLk9m6uK-T1YSbwv9f2X-EM7wKro";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;