
import { createClient } from "https://esm.sh/@supabase/supabase-js"

const supabaseURL = "https://gzwbedfbztmwnuzdhlkg.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6d2JlZGZienRtd251emRobGtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0Mzg3NzMsImV4cCI6MjA2NzAxNDc3M30.RRXk1HdWu9RP-y6nr0ZMK0D_LXcuVAO-eQ5MHDDIwn4"

const supabase  =  createClient (supabaseURL , supabaseKey )
export default supabase


