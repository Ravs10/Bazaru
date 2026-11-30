"use client";
import { useState, useEffect } from "react";
import { supabase } from "../supabase";

export default function UserProfile({ user }) {
  const [form, setForm] = useState({ full_name: "", mobile: "", upi_id: "", bank_account: "", ifsc: "", address: "", pincode: "" });
  const [saving, setSaving] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    (async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (data) {
        setForm({
          full_name: data.full_name || data.name || "",
          mobile: data.mobile || "", upi_id: data.upi_id || "",
          bank_account: data.bank_account || "", ifsc: data.ifsc || "",
          address: data.address || "", pincode: data.pincode || "",
        });
        if (data.mobile?.length >= 10 && (data.upi_id || data.bank_account)) setIsComplete(true);
      }
    })();
  }, [user]);

  const save = async () => {
    if (!form.full_name.trim()) return alert("Full Name bhariye");
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return alert("Sahi 10-digit Mobile daliye");
    if (!form.upi_id && !form.bank_account) return alert("UPI ID ya Bank Account me se ek bhariye");
    if (form.bank_account && !form.ifsc) return alert("Bank diya hai to IFSC bhi dijiye");
    setSaving(true);
    const { error } = await supabase.from("profiles").update(form).eq("id", user.id);
    setSaving(false);
    if (error) return alert("Error: " + error.message);
    setIsComplete(true);
    alert("✅ Profile Complete! Ab Redeem kar sakte ho");
  };

  if (!user) return <div style={{ background: "#fff", padding: 14, borderRadius: 12, textAlign: "center" }}>Profile ke liye pehle Login karo</div>;

  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 16, border: "1px solid #e8ecf3" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>👤 My Profile</b>
        <span style={{ fontSize: 12, fontWeight: 800, padding: "4px 10px", borderRadius: 999, background: isComplete ? "#dcfce7" : "#fef3c7", color: isComplete ? "#15803d" : "#92400e" }}>
          {isComplete ? "✅ Complete - Redeem Ready" : "⚠️ Incomplete - Redeem Blocked"}
        </span>
      </div>
      {[["full_name", "Full Name *", "Ravish Kumar"], ["mobile", "Mobile Number *", "9876543210"], ["upi_id", "UPI ID", "ravish@paytm"], ["bank_account", "Bank Account No.", "1234567890"], ["ifsc", "IFSC Code", "SBIN0001234"], ["address", "Full Address", "Domariaganj, UP"], ["pincode", "Pincode", "272189"]].map(([key, label, ph]) => (
        <div key={key} style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{label}</div>
          <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={ph} style={{ width: "100%", padding: "11px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none" }} />
        </div>
      ))}
      <button onClick={save} disabled={saving} style={{ width: "100%", background: "linear-gradient(135deg,#6366f1,#a855f7)", color: "#fff", padding: 12, borderRadius: 11, fontWeight: 800, fontSize: 14 }}>
        {saving ? "Saving..." : "💾 Save Profile"}
      </button>
    </div>
  );
}
