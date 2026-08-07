import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://gxjofjkzdegiwkapwiss.supabase.co';
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4am9mamt6ZGVnaXdrYXB3aXNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2MTU3ODMsImV4cCI6MjA5ODE5MTc4M30.ZBwKpKwiIuxZk_qQxnY6MUzPUKjq1qiExDK3WmCb8bE";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
