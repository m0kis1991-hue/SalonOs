import Link from "next/link";

export default function DemoLanding() {
  return (
    <main style={{ minHeight:"100vh", background:"#FAFAF8", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"'Inter', sans-serif", padding:24 }}>
      <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:28, fontWeight:600, color:"#9A7D3A", letterSpacing:2, marginBottom:8 }}>
        SALON<span style={{ fontWeight:300 }}>OS</span>
      </div>
      <div style={{ fontSize:13, color:"#aaa", marginBottom:48, letterSpacing:1 }}>DEMO MODE</div>

      <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:300, textAlign:"center", marginBottom:12 }}>
        Επίλεξε προβολή
      </h2>
      <p style={{ color:"#888", fontSize:14, marginBottom:40, textAlign:"center" }}>
        Δες την πλατφόρμα από τη σκοπιά ιδιοκτήτη ή πελάτη
      </p>

      <div style={{ display:"flex", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
        <Link href="/demo/owner" style={{
          display:"flex", flexDirection:"column", alignItems:"center", gap:12,
          padding:"32px 48px", background:"#111", borderRadius:16, textDecoration:"none",
          border:"1px solid #333", transition:"all .2s"
        }}>
          <span style={{ fontSize:40 }}>💇‍♀️</span>
          <span style={{ color:"#fff", fontWeight:600, fontSize:16 }}>Ιδιοκτήτης</span>
          <span style={{ color:"#888", fontSize:13, textAlign:"center", maxWidth:180 }}>
            Dashboard, ραντεβού, στατιστικά, ρυθμίσεις
          </span>
          <span style={{ marginTop:4, padding:"6px 18px", background:"#9A7D3A", color:"#fff", borderRadius:6, fontSize:12, fontWeight:500 }}>
            Άνοιγμα →
          </span>
        </Link>

        <Link href="/demo/client" style={{
          display:"flex", flexDirection:"column", alignItems:"center", gap:12,
          padding:"32px 48px", background:"#fff", borderRadius:16, textDecoration:"none",
          border:"1px solid #e8e0d0"
        }}>
          <span style={{ fontSize:40 }}>🪑</span>
          <span style={{ color:"#111", fontWeight:600, fontSize:16 }}>Πελάτης</span>
          <span style={{ color:"#888", fontSize:13, textAlign:"center", maxWidth:180 }}>
            Online κράτηση, επιλογή υπηρεσίας & τεχνικού
          </span>
          <span style={{ marginTop:4, padding:"6px 18px", background:"#F5EDD6", color:"#9A7D3A", borderRadius:6, fontSize:12, fontWeight:500 }}>
            Άνοιγμα →
          </span>
        </Link>
      </div>

      <Link href="/" style={{ marginTop:40, fontSize:13, color:"#bbb", textDecoration:"none" }}>
        ← Πίσω στην αρχική
      </Link>
    </main>
  );
}
