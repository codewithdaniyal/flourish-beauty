const SUPABASE_URL = 'https://tilwrkbxfyfotjevgpmu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRpbHdya2J4Znlmb3RqZXZncG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyMDIxOTksImV4cCI6MjA4Nzc3ODE5OX0.g827DXwEMIuMmTj_42Z8qQDT3Z3QD-yI4PFTtoJgrSE';

fetch(SUPABASE_URL + '/rest/v1/services?select=*', {
    headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY
    }
}).then(res => res.text()).then(data => {
    console.log("Raw Response:");
    console.log(data);
}).catch(console.error);
