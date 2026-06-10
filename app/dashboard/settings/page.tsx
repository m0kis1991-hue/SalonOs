"use client";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase-browser";
import type { Salon } from "@/lib/types";

const GOLD = "#9A7D3A";

export default function SettingsPage() {
  const { user } = useAuth();
  const [salon,  setSalon]  = useState<Partial<Salon>>({});
  const [saved,  setSaved]  = useState(false);
  const [loading,setLoading]= useState(true);
  const sb = createClient();

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await sb.from("salons").select("*").eq("owner_id", user.id).maybeSingle();
    if (data) setSalon(data);
    else setSalon({ name:"", phone:"", email:"", address:"" });
    setLoading(false);
  }, [user, sb]);

  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!user) return;
    if ((salon as Salon).id) {
      await sb.from("salons").update(salon).eq("id", (salon as Salon).id);
    } else {
      const { data } = await sb.from("salons").insert({ owner_id: user.id, name: salon.name || "Κομμωτήριο", ...salon }).select().single();
      if (data) setSalon(data);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inp = (label: string, key: keyof Salon, placeholder="", type="text") => (
    <div style={{ marginBottom:16 }}>
      <label style={{ fontSize:13, color:"#555", display:"block", marginBottom:6 }}>{label}</label>
      <input
        type={type}
        value={(salon[key] as string) ?? ""}
        onChange={e => setSalon(p => ({...p, [key]: e.target.value}))}
        placeholder={placeholder}
        style={{ width:"100%", padding:"10px 14px", border:"1px solid #d0c8b8", borderRadius:8, fontSize:14, boxSizing:"border-box", background:"#fff" }}
      />
    </div>
  );

  const toggle = (label: string, key: keyof Salon) => (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:"1px solid #f0ebe0" }}>
      <span style={{ fontSize:14 }}>{label}</span>
      <button onClick={() => setSalon(p => ({...p, [key]: !p[key]}))} style={{
        width:44, height:24, borderRadius:12, border:"none", cursor:"pointer",
        background: salon[key] ? GOLD : "#d0c8b8",
        position:"relative", transition:"background .2s"
      }}>
        <span style={{
          position:"absolute", top:3, left: salon[key] ? 22 : 3,
          width:18, height:18, borderRadius:"50%", background:"#fff",
          transition:"left .2s", display:"block"
        }} />
      </button>
    </div>
  );

  if (loading) return <div style={{ padding:40, color:"#888" }}>Φόρτωση…</div>;

  return (
    <div style={{ padding:32, maxWidth:640 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:28 }}>Ρυθμίσεις</h1>

      {/* Salon details */}
      <section style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, marginBottom:20 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, marginBottom:20 }}>Στοιχεία Καταστήματος</h3>
        {inp("Όνομα Κομμωτηρίου *", "name", "π.χ. Κομμωτήριο Μαρία")}
        {inp("Τηλέφωνο", "phone", "+30 210 1234567", "tel")}
        {inp("Email", "email", "info@salon.gr", "email")}
        {inp("Διεύθυνση", "address", "Λεωφόρος Αθηνών 1")}
        {inp("Πόλη", "city", "Αθήνα")}
        {inp("Review Link (Google/Tripadvisor)", "review_link", "https://g.page/r/...")}
      </section>

      {/* Integrations */}
      <section style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, marginBottom:20 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, marginBottom:16 }}>Ενσωματώσεις</h3>
        {toggle("Google Calendar", "google_calendar_enabled")}
        {salon.google_calendar_enabled && inp("Google Calendar ID", "google_calendar_id", "primary ή calendar@group.calendar.google.com")}
        {toggle("Email ειδοποιήσεις (Resend)", "resend_enabled")}
        {salon.resend_enabled && inp("Email αποστολής", "resend_from_email", "noreply@yoursalon.gr", "email")}
        {toggle("WhatsApp (Twilio)", "whatsapp_enabled")}
        {salon.whatsapp_enabled && inp("Αριθμός WhatsApp Business", "whatsapp_phone", "+30 694 1234567", "tel")}
        {toggle("Online Πληρωμές (Stripe)", "stripe_enabled")}
      </section>

      {/* Booking settings */}
      <section style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, marginBottom:24 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, marginBottom:16 }}>Ρυθμίσεις Κρατήσεων</h3>
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:13, color:"#555", display:"block", marginBottom:6 }}>
            Αποστολή review request (ώρες μετά ολοκλήρωση)
          </label>
          <input type="number" min={0} max={48} value={salon.review_delay_hours ?? 2}
            onChange={e => setSalon(p => ({...p, review_delay_hours: +e.target.value}))}
            style={{ width:100, padding:"10px 14px", border:"1px solid #d0c8b8", borderRadius:8, fontSize:14 }}
          />
        </div>
        <div>
          <label style={{ fontSize:13, color:"#555", display:"block", marginBottom:6 }}>
            Δυνατότητα κράτησης έως (μέρες μπροστά)
          </label>
          <input type="number" min={7} max={180} value={salon.advance_booking_days ?? 60}
            onChange={e => setSalon(p => ({...p, advance_booking_days: +e.target.value}))}
            style={{ width:100, padding:"10px 14px", border:"1px solid #d0c8b8", borderRadius:8, fontSize:14 }}
          />
        </div>
      </section>

      <button onClick={save} style={{
        padding:"12px 32px", background:GOLD, color:"#fff", border:"none",
        borderRadius:8, fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"inherit"
      }}>
        {saved ? "✓ Αποθηκεύτηκε!" : "Αποθήκευση"}
      </button>
    </div>
  );
}
