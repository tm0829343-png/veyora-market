"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? "");
    });
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <main className="container" style={{ padding: 40 }}>
      <h1>Veyora Market Dashboard</h1>
      <p>Welcome {email || "User"}</p>
      <p>Your marketplace account is ready.</p>
      <button onClick={logout}>Logout</button>
    </main>
  );
}
