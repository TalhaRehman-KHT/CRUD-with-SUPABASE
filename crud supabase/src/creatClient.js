import { createClient } from "@supabase/supabase-js";

const apiUrl = "https://uohvefpeobuvcieivbux.supabase.co";
const apiKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvaHZlZnBlb2J1dmNpZWl2YnV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4ODM4MjcsImV4cCI6MjA3MDQ1OTgyN30.vZp4yaXQcPPUUKZOX-UbVLnOzXe311QcuVck9Ixnxto";

export const supabase = createClient("https://uohvefpeobuvcieivbux.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvaHZlZnBlb2J1dmNpZWl2YnV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4ODM4MjcsImV4cCI6MjA3MDQ1OTgyN30.vZp4yaXQcPPUUKZOX-UbVLnOzXe311QcuVck9Ixnxto");