import React, { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

const Profile = () => {

  const [userdata, setUserdata] = useState([]);

  useEffect(() => {
    getUserdata();
  }, []);

  async function getUserdata() {
    const { data } = await supabase.from("users").select();
setUserdata(data);
console.log(userdata);
  }

}

export default Profile