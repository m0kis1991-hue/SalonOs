"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

const GOLD = "#9A7D3A";

function AuthForm() {
  const router       = useRouter();
  const params       = useSearchParams();
  const [mode, setMode]   = useState<"login"|"register">(params.get("mode") === "register" ? "register" : "login");
  const [role, setRole]   = useState<"owner"|"client">("owner");
  const [step, setStep]   = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  // Form fields
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [name,     setName]     = useState("");
  const [phone,    setPhone]    = useState("");
  const [salonName,setSalonName]= useState("");
  const [salonAddr,setSalonAddr]= useState("");

  const sb = createClient();

  const handleSubmit = async () => {
    setError(""); setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
      } else {
        if (step === 1 && role === "owner") { setStep(2); setLoading(false); return; }

        const { data, error } = await sb.auth.signUp({
          email, password,
          options: { data: { full_name: name, role } }
        });
        if (error) throw error;

        if (data.user && role === "owner") {
          // Create salon record
          await sb.from("salons").insert({
            owner_id: data.user.id,
            name:     salonName || "Το Κομμωτήριό μου",
            address:  salonAddr || null,
          });
        }

        router.push("/dashboard");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Σφάλμα σύνδεσης");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: "google" | "facebook") => {
    const { error } = await sb.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  };

  const inp: React.CSSProperties = {
    width:"100%", padding:"10px 14px", border:"1px solid #d0c8b8",
    borderRadius:8, fontSize:14, outline:"none", boxSizing:"border-box",
    background:"#fff", marginTop:6,
  };
  const btn: React.CSSProperties = {
    width:"100%", padding:"12px", background:GOLD, color:"#fff",
    border:"none", borderRadius:8, fontSize:15, fontWeight:500,
    cursor:"pointer", marginTop:8,
  };

  return (
    <div style={{ minHeight:"100vh", background:"#FAFAF8", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:16, padding:40, width:"100%", maxWidth:440 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:28, fontWeight:600, color:GOLD, letterSpacing:2 }}>
            SALON<span style={{ fontWeight:300 }}>OS</span>
          </div>
          <div style={{ fontSize:14, color:"#888", marginTop:6 }}>
            {mode === "login" ? "Σύνδεση στον λογαριασμό σου" : "Δημιουργία νέου λογαριασμού"}
          </div>
        </div>

        {/* OAuth */}
        <div style={{ display:"flex", gap:10, marginBottom:20 }}>
          {(["google","facebook"] as const).map(p => (
            <button key={p} onClick={() => handleOAuth(p)} style={{
              flex:1, padding:"10px", border:"1px solid #d0c8b8", borderRadius:8,
              background:"#fff", cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6
            }}>
              {p === "google" ? "🔵 Google" : "🔷 Facebook"}
            </button>
          ))}
        </div>
        <div style={{ textAlign:"center", fontSize:12, color:"#bbb", marginBottom:20 }}>— ή με email —</div>

        {mode === "register" && step === 1 && (
          <div style={{ display:"flex", gap:8, marginBottom:20 }}>
            {(["owner","client"] as const).map(r => (
              <button key={r} onClick={() => setRole(r)} style={{
                flex:1, padding:"10px", border:`2px solid ${role===r ? GOLD : "#d0c8b8"}`,
                borderRadius:8, background: role===r ? "#FFF8EC" : "#fff",
                color: role===r ? GOLD : "#666", cursor:"pointer", fontSize:13, fontWeight:500
              }}>
                {r === "owner" ? "👤 Ιδιοκτήτης" : "💇 Πελάτης"}
              </button>
            ))}
          </div>
        )}

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {(mode === "register" && step === 1) && (
            <div>
              <label style={{ fontSize:13, color:"#555" }}>Ονοματεπώνυμο</label>
              <input style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder="π.χ. Μαρία Παπαδοπούλου" />
            </div>
          )}

          <div>
            <label style={{ fontSize:13, color:"#555" }}>Email</label>
            <input style={inp} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@example.com" />
          </div>
          <div>
            <label style={{ fontSize:13, color:"#555" }}>Κωδικός</label>
            <input style={inp} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Τουλάχιστον 6 χαρακτήρες" />
          </div>

          {mode === "register" && step === 2 && (
            <>
              <div>
                <label style={{ fontSize:13, color:"#555" }}>Όνομα Κομμωτηρίου *</label>
                <input style={inp} value={salonName} onChange={e=>setSalonName(e.target.value)} placeholder="π.χ. Κομμωτήριο Μαρία" />
              </div>
              <div>
                <label style={{ fontSize:13, color:"#555" }}>Διεύθυνση</label>
                <input style={inp} value={salonAddr} onChange={e=>setSalonAddr(e.target.value)} placeholder="Λεωφόρος Αθηνών 1, Αθήνα" />
              </div>
            </>
          )}
        </div>

        {error && <div style={{ marginTop:12, padding:"10px 14px", background:"#FEF2F2", color:"#DC2626", borderRadius:8, fontSize:13 }}>{error}</div>}

        <button style={btn} onClick={handleSubmit} disabled={loading}>
          {loading ? "⏳ Παρακαλώ περιμένετε..." :
           mode === "login" ? "Σύνδεση" :
           (step === 1 && role === "owner") ? "Επόμενο →" : "Δημιουργία Λογαριασμού"}
        </button>

        <div style={{ textAlign:"center", marginTop:16, fontSize:13, color:"#888" }}>
          {mode === "login" ? (
            <>Δεν έχεις λογαριασμό; <button onClick={() => setMode("register")} style={{ color:GOLD, background:"none", border:"none", cursor:"pointer" }}>Εγγραφή</button></>
          ) : (
            <>Έχεις ήδη λογαριασμό; <button onClick={() => setMode("login")} style={{ color:GOLD, background:"none", border:"none", cursor:"pointer" }}>Σύνδεση</button></>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return <Suspense><AuthForm /></Suspense>;
}
