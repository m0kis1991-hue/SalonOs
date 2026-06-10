import Link from "next/link";

const GOLD   = "#9A7D3A";
const GOLD_L = "#F5EDD6";

const features = [
  { icon: "✂️", title: "Online Κρατήσεις", desc: "Πελάτες κάνουν κράτηση 24/7 από οποιαδήποτε συσκευή" },
  { icon: "🔔", title: "Αυτόματες Ειδοποιήσεις", desc: "Email & WhatsApp επιβεβαίωση, υπενθύμιση και αξιολόγηση" },
  { icon: "💳", title: "Online Πληρωμές", desc: "Προπληρωμή μέσω Stripe — μηδενικές no-shows" },
  { icon: "👁️", title: "Έλεγχος Ορατότητας", desc: "Κρύψε ραντεβού από την reception χωρίς να χάνεις στατιστικά" },
  { icon: "📅", title: "Google Calendar", desc: "Συγχρονισμός σε πραγματικό χρόνο με το ημερολόγιό σου" },
  { icon: "📊", title: "Στατιστικά", desc: "Έσοδα, δημοφιλείς υπηρεσίες και ανάλυση ανά τεχνικό" },
];

export default function Landing() {
  return (
    <main style={{ fontFamily: "'Inter', sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"20px 40px", borderBottom:"1px solid #e8e0d0" }}>
        <span style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:26, fontWeight:600, color:GOLD, letterSpacing:2 }}>
          SALON<span style={{ fontWeight:300 }}>OS</span>
        </span>
        <div style={{ display:"flex", gap:12 }}>
          <Link href="/auth" style={{ padding:"9px 20px", border:`1px solid ${GOLD}`, color:GOLD, borderRadius:6, textDecoration:"none", fontSize:14 }}>
            Σύνδεση
          </Link>
          <Link href="/auth?mode=register" style={{ padding:"9px 20px", background:GOLD, color:"#fff", borderRadius:6, textDecoration:"none", fontSize:14 }}>
            Δωρεάν Εγγραφή
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign:"center", padding:"80px 40px 60px" }}>
        <div style={{ display:"inline-block", background:GOLD_L, color:GOLD, padding:"4px 14px", borderRadius:20, fontSize:12, fontWeight:500, marginBottom:20, letterSpacing:1 }}>
          🇬🇷 ΦΤΙΑΓΜΕΝΟ ΓΙΑ ΤΗΝ ΕΛΛΗΝΙΚΗ ΑΓΟΡΑ
        </div>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:"clamp(40px,7vw,72px)", fontWeight:300, lineHeight:1.1, marginBottom:20, color:"#111" }}>
          Το κομμωτήριό σου,<br />
          <em style={{ color:GOLD }}>οργανωμένο τέλεια.</em>
        </h1>
        <p style={{ fontSize:18, color:"#666", maxWidth:520, margin:"0 auto 36px", lineHeight:1.6 }}>
          Κρατήσεις, ειδοποιήσεις, πληρωμές και στατιστικά — όλα σε μία πλατφόρμα.
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <Link href="/auth?mode=register" style={{ padding:"14px 32px", background:GOLD, color:"#fff", borderRadius:8, textDecoration:"none", fontSize:15, fontWeight:500 }}>
            Ξεκίνα Δωρεάν — 14 μέρες trial
          </Link>
          <Link href="/dashboard" style={{ padding:"14px 32px", border:`1px solid #d0c8b8`, color:"#444", borderRadius:8, textDecoration:"none", fontSize:15 }}>
            Demo Dashboard →
          </Link>
        </div>
      </section>

      {/* STATS */}
      <div style={{ display:"flex", justifyContent:"center", gap:48, padding:"20px 40px 48px", flexWrap:"wrap" }}>
        {[["500+","Κομμωτήρια"],["50K+","Κρατήσεις/μήνα"],["4.9★","Βαθμολογία"],["14","Μέρες δωρεάν"]].map(([v,l]) => (
          <div key={l} style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:600, color:GOLD }}>{v}</div>
            <div style={{ fontSize:13, color:"#888", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section style={{ maxWidth:1000, margin:"0 auto", padding:"40px 40px 80px", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24 }}>
        {features.map(f => (
          <div key={f.title} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:28 }}>
            <div style={{ fontSize:28, marginBottom:12 }}>{f.icon}</div>
            <div style={{ fontWeight:600, marginBottom:8 }}>{f.title}</div>
            <div style={{ fontSize:14, color:"#666", lineHeight:1.6 }}>{f.desc}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
