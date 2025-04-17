// lib/supabaseClient.js

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://inognsvpdicmcbjqgjqy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlub2duc3ZwZGljbWNianFnanF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ4MDcxMTEsImV4cCI6MjA2MDM4MzExMX0.gWgqu-HJopzYLqd-TwG53LdPkFObMHyspBRA2zqcSJI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
