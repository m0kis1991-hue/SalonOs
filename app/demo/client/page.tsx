"use client";
import { useState } from "react";
import Link from "next/link";

const GOLD = "#9A7D3A";
const GOLD_L = "#F5EDD6";

const SERVICES = [
  { id:1, name:"Ανδρικό Κούρεμα",    cat:"Κούρεμα",  price:15,  dur:30  },
  { id:2, name:"Γυναικείο Κούρεμα",  cat:"Κούρεμα",  price:25,  dur:45  },
  { id:3, name:"Βαφή Μαλλιών",       cat:"Βαφή",     price:60,  dur:90  },
  { id:4, name:"Highlights",          cat:"Βαφή",     price:80,  dur:120 },
  { id:5, name:"Ombre / Balayage",    cat:"Βαφή",     price:100, dur:150 },
  { id:6, name:"Keratin Θεραπεία",    cat:"Θεραπεία", price:120, dur:180 },
  { id:7, name:"Χτένισμα",            cat:"Styling",  price:20,  dur:30  },
  { id:8, name:"Πλύσιμο + Χτένισμα", cat:"Styling",  price:28,  dur:40  },
];

const STAFF = [
  { id:0, name:"Οποιοσδήποτε", role:"Αυτόματη Ανάθεση", initials:"?" },
  { id:1, name:"Αλεξάνδρα",   role:"Senior Stylist",    initials:"ΑΠ" },
  { id:2, name:"Μαρία",        role:"Colorist",          initials:"ΜΚ" },
  { id:3, name:"Γιώργος",      role:"Barber",            initials:"ΓΝ" },
];

const DATES = ["Τετ 11/6","Πεμ 12/6","Παρ 13/6","Δευτ 16/6","Τρι 17/6","Τετ 18/6","Πεμ 19/6"];
const TIMES = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","13:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];
const UNAVAILABLE = ["09:00","11:30","14:00"]; // mock unavailable slots

export default function ClientDemo() {
  const [step, setStep] = useState(1);
  const [svc,  setSvc]  = useState<typeof SERVICES[0]|null>(null);
  const [stf,  setStf]  = useState<typeof STAFF[0]|null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [pay,  setPay]  = useState("store");
  const [name, setName] = useState("Παναγιώτης Δημητρίου");
  const [phone,setPhone]= useState("697 123 4567");

  const cats = [...new Set(SERVICES.map(s => s.cat))];

  const prog = (n: number) => ({
    width:28, height:28, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:12, fontWeight:600,
    background: step>n ? GOLD : step===n ? "#111" : "#e8e0d0",
    color:      step>n ? "#fff" : step===n ? "#fff" : "#999",
  } as React.CSSProperties);

  return (
    <div style={{ minHeight:"100vh", background:"#FAFAF8", fontFamily:"'Inter', sans-serif" }}>
      {/* Header */}
      <div style={{ background:"#fff", borderBottom:"1px solid #e8e0d0", padding:"16px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:600, color:GOLD, letterSpacing:2 }}>
          SALON<span style={{ fontWeight:300 }}>OS</span>
        </div>
        <div style={{ fontSize:13, color:"#888" }}>Κομμωτήριο Αλεξάνδρα</div>
        <Link href="/demo" style={{ fontSize:12, color:"#aaa", textDecoration:"none" }}>← Demo</Link>
      </div>

      {/* Progress */}
      <div style={{ maxWidth:560, margin:"0 auto", padding:"28px 24px 0" }}>
        <div style={{ display:"flex", alignItems:"center", gap:0, marginBottom:32 }}>
          {["Υπηρεσία","Τεχνικός","Ώρα","Επιβεβαίωση"].map((label,i) => (
            <div key={label} style={{ display:"flex", alignItems:"center", flex: i<3 ? 1 : 0 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={prog(i+1)}>{step>i+1 ? "✓" : i+1}</div>
                <div style={{ fontSize:10, color:step===i+1?GOLD:step>i+1?"#888":"#ccc", fontWeight:step===i+1?600:400, whiteSpace:"nowrap" }}>{label}</div>
              </div>
              {i < 3 && <div style={{ flex:1, height:2, background: step>i+1?GOLD:"#e8e0d0", margin:"0 4px", marginBottom:16 }} />}
            </div>
          ))}
        </div>

        {/* STEP 1 — Service */}
        {step===1 && (
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:26, fontWeight:400, marginBottom:20 }}>Επίλεξε Υπηρεσία</h2>
            {cats.map(cat => (
              <div key={cat} style={{ marginBottom:20 }}>
                <div style={{ fontSize:11, fontWeight:600, color:GOLD, letterSpacing:1, marginBottom:10 }}>{cat.toUpperCase()}</div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {SERVICES.filter(s => s.cat===cat).map(s => (
                    <button key={s.id} onClick={() => { setSvc(s); setStep(2); }} style={{
                      display:"flex", justifyContent:"space-between", alignItems:"center",
                      padding:"16px 20px", background:"#fff", border:`2px solid ${svc?.id===s.id?GOLD:"#e8e0d0"}`,
                      borderRadius:10, cursor:"pointer", fontFamily:"inherit", textAlign:"left",
                    }}>
                      <div>
                        <div style={{ fontWeight:500, fontSize:14 }}>{s.name}</div>
                        <div style={{ fontSize:12, color:"#888", marginTop:2 }}>{s.dur} λεπτά</div>
                      </div>
                      <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:600, color:GOLD }}>€{s.price}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STEP 2 — Staff */}
        {step===2 && (
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:26, fontWeight:400, marginBottom:20 }}>Επίλεξε Τεχνικό</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {STAFF.map(s => (
                <button key={s.id} onClick={() => { setStf(s); setStep(3); }} style={{
                  display:"flex", alignItems:"center", gap:16, padding:"16px 20px",
                  background:"#fff", border:`2px solid ${stf?.id===s.id?GOLD:"#e8e0d0"}`,
                  borderRadius:10, cursor:"pointer", fontFamily:"inherit", textAlign:"left",
                }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", background:s.id===0?"#f5f0e8":GOLD_L, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:600, color:GOLD, flexShrink:0 }}>
                    {s.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight:500 }}>{s.name}</div>
                    <div style={{ fontSize:12, color:"#888" }}>{s.role}</div>
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} style={{ marginTop:16, fontSize:13, color:"#888", background:"none", border:"none", cursor:"pointer", fontFamily:"inherit" }}>← Πίσω</button>
          </div>
        )}

        {/* STEP 3 — Date & Time */}
        {step===3 && (
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:26, fontWeight:400, marginBottom:20 }}>Επίλεξε Ημέρα & Ώρα</h2>
            <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:8, marginBottom:20 }}>
              {DATES.map(d => (
                <button key={d} onClick={() => setDate(d)} style={{
                  padding:"10px 16px", borderRadius:10, border:`2px solid ${date===d?GOLD:"#e8e0d0"}`,
                  background: date===d?GOLD_L:"#fff", cursor:"pointer", fontFamily:"inherit",
                  fontSize:12, fontWeight:date===d?600:400, whiteSpace:"nowrap",
                  color: date===d?GOLD:"#444",
                }}>
                  {d}
                </button>
              ))}
            </div>
            {date && (
              <>
                <div style={{ fontSize:12, color:"#888", marginBottom:10 }}>Διαθέσιμες ώρες</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:20 }}>
                  {TIMES.map(t => {
                    const taken = UNAVAILABLE.includes(t);
                    return (
                      <button key={t} disabled={taken} onClick={() => setTime(t)} style={{
                        padding:"10px 0", borderRadius:8, border:`2px solid ${time===t?GOLD:taken?"#f0ebe0":"#e8e0d0"}`,
                        background: time===t?GOLD:taken?"#fafafa":"#fff",
                        color:      time===t?"#fff":taken?"#ccc":"#444",
                        cursor:     taken?"not-allowed":"pointer",
                        fontFamily:"inherit", fontSize:13, fontWeight:time===t?600:400,
                      }}>
                        {t}
                      </button>
                    );
                  })}
                </div>
                {time && (
                  <button onClick={() => setStep(4)} style={{ width:"100%", padding:"14px", background:GOLD, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:500, cursor:"pointer", fontFamily:"inherit" }}>
                    Συνέχεια →
                  </button>
                )}
              </>
            )}
            <button onClick={() => setStep(2)} style={{ marginTop:12, fontSize:13, color:"#888", background:"none", border:"none", cursor:"pointer", fontFamily:"inherit" }}>← Πίσω</button>
          </div>
        )}

        {/* STEP 4 — Confirm */}
        {step===4 && (
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:26, fontWeight:400, marginBottom:20 }}>Επιβεβαίωση Κράτησης</h2>
            <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, marginBottom:20 }}>
              {[
                ["Υπηρεσία", svc?.name],
                ["Τεχνικός", stf?.name],
                ["Ημερομηνία", date],
                ["Ώρα", time],
                ["Διάρκεια", `${svc?.dur} λεπτά`],
                ["Τιμή", `€${svc?.price}`],
              ].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #f5f0e8", fontSize:14 }}>
                  <span style={{ color:"#666" }}>{k}</span>
                  <span style={{ fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:13, fontWeight:500, marginBottom:10 }}>Τρόπος Πληρωμής</div>
              <div style={{ display:"flex", gap:10 }}>
                {[["store","💵 Στο Κατάστημα"],["online","💳 Online Προπληρωμή"]].map(([v,l]) => (
                  <button key={v} onClick={() => setPay(v)} style={{
                    flex:1, padding:"12px", borderRadius:8, border:`2px solid ${pay===v?GOLD:"#e8e0d0"}`,
                    background:pay===v?GOLD_L:"#fff", color:pay===v?GOLD:"#444",
                    cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:pay===v?600:400
                  }}>{l}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:13, fontWeight:500, marginBottom:10 }}>Στοιχεία Επικοινωνίας</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="Ονοματεπώνυμο"
                  style={{ padding:"10px 14px", border:"1px solid #d0c8b8", borderRadius:8, fontSize:14, fontFamily:"inherit" }} />
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Τηλέφωνο"
                  style={{ padding:"10px 14px", border:"1px solid #d0c8b8", borderRadius:8, fontSize:14, fontFamily:"inherit" }} />
              </div>
            </div>

            <button onClick={() => setStep(5)} style={{ width:"100%", padding:"14px", background:GOLD, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:500, cursor:"pointer", fontFamily:"inherit" }}>
              {pay==="online" ? "Πληρωμή & Κράτηση →" : "Επιβεβαίωση Κράτησης →"}
            </button>
            <button onClick={() => setStep(3)} style={{ width:"100%", marginTop:8, padding:"12px", background:"#fff", color:"#666", border:"1px solid #d0c8b8", borderRadius:10, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>← Πίσω</button>
          </div>
        )}

        {/* STEP 5 — Success */}
        {step===5 && (
          <div style={{ textAlign:"center", padding:"20px 0 40px" }}>
            <div style={{ fontSize:56, marginBottom:16 }}>✅</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:8 }}>Η κράτησή σας επιβεβαιώθηκε!</h2>
            <p style={{ color:"#666", marginBottom:4 }}>Θα λάβετε επιβεβαίωση στο κινητό σας.</p>
            <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, margin:"24px 0", textAlign:"left" }}>
              {[
                ["Υπηρεσία", svc?.name],
                ["Τεχνικός", stf?.name],
                ["Ημερομηνία", `${date} στις ${time}`],
                ["Τιμή", `€${svc?.price}`],
                ["Πελάτης", name],
              ].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #f5f0e8", fontSize:14 }}>
                  <span style={{ color:"#666" }}>{k}</span><span style={{ fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize:13, color:"#888", marginBottom:24 }}>Προσθέστε στο ημερολόγιό σας:</div>
            <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", marginBottom:32 }}>
              {["📅 Google Calendar","🍎 Apple Calendar","📆 Outlook"].map(l => (
                <button key={l} style={{ padding:"10px 16px", background:"#fff", border:"1px solid #d0c8b8", borderRadius:8, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>{l}</button>
              ))}
            </div>
            <button onClick={() => { setStep(1); setSvc(null); setStf(null); setDate(""); setTime(""); }}
              style={{ padding:"12px 32px", background:GOLD, color:"#fff", border:"none", borderRadius:8, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>
              Νέα Κράτηση
            </button>
            <div style={{ marginTop:12 }}>
              <Link href="/demo" style={{ fontSize:13, color:"#aaa", textDecoration:"none" }}>← Demo menu</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
