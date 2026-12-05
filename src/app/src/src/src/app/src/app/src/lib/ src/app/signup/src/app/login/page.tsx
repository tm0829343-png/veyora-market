"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setMessage(error ? error.message : "Login successful!");
  }

  return (
    <main className="container" style={{ padding: 40 }}>
      <h1>Login to Veyora Market</h1>
      <p>Email</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <p>Password</p>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
      <p>{message}</p>
    </main>
  );
}
