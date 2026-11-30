"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import UserProfile from "../../lib/coins/UserProfile";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data?.user) {
        const { data: prof } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
        setUser({ id: data.user.id, email: data.user.email, ...prof });
      }
    });
  }, []);
  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: 16, background: "#f1f3f6", minHeight: "100vh" }}>
      <button onClick={() => window.location.href = "/"} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "8px 14px", borderRadius: 10, fontWeight: 800, marginBottom: 12 }}>← Back to Home</button>
      <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 12 }}>👤 My Profile</h1>
      <UserProfile user={user} />
    </div>
  );
}
