// HashmiMart Supabase Configuration

const SUPABASE_URL = "https://obfbmnmkxyswranmvkrg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_-KNbhAjjirzX-81c3JO0Fw_5xkfgsaf";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("HashmiMart Supabase Connected Successfully!");
