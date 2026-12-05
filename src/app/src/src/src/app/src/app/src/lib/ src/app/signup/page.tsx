"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function signup() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setMessage(error ? error.message : "Check your email to confirm signup.");
  }

  return (
    <main className="container" style={{ padding: 40 }}>
      <h1>Create Veyora Account</h1>
      <p>Email</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <p>Password</p>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={signup}>Sign Up</button>
      <p>{message}</p>
    </main>
  );
}
