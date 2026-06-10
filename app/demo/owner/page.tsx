"use client";
import { useState } from "react";
import Link from "next/link";

const GOLD = "#9A7D3A";
const GOLD_L = "#F5EDD6";

// ─── MOCK DATA ───────────────────────────────────────────────
const SALON = {
  name: "Κομμωτήριο Αλεξάνδρα",
  address: "Λεωφόρος Κηφισίας 42, Αθήνα",
  phone: "+30 210 6985412",
};

const STAFF = [
  { id:1, name:"Αλεξάνδρα", role:"Senior Stylist", initials:"ΑΠ", color:"#9A7D3A" },
  { id:2, name:"Μαρία",     role:"Colorist",       initials:"ΜΚ", color:"#C4956A" },
  { id:3, name:"Γιώργος",   role:"Barber",         initials:"ΓΝ", color:"#6B7280" },
];

const SERVICES = [
  { id:1, name:"Ανδρικό Κούρεμα",   cat:"Κούρεμα",  price:15,  dur:30  },
  { id:2, name:"Γυναικείο Κούρεμα", cat:"Κούρεμα",  price:25,  dur:45  },
  { id:3, name:"Βαφή Μαλλιών",      cat:"Βαφή",     price:60,  dur:90  },
  { id:4, name:"Highlights",         cat:"Βαφή",     price:80,  dur:120 },
  { id:5, name:"Ombre / Balayage",   cat:"Βαφή",     price:100, dur:150 },
  { id:6, name:"Keratin Θεραπεία",   cat:"Θεραπεία", price:120, dur:180 },
  { id:7, name:"Χτένισμα",           cat:"Styling",  price:20,  dur:30  },
  { id:8, name:"Πλύσιμο + Χτένισμα",cat:"Styling",  price:28,  dur:40  },
];

const PRODUCTS = [
  { id:1, name:"Κερί Μαλλιών",           brand:"Wella Professionals",   price:18, stock:12 },
  { id:2, name:"Σαμπουάν Ενυδάτωσης",    brand:"L'Oréal Série Expert",  price:22, stock:8  },
  { id:3, name:"Μάσκα Αναδόμησης",       brand:"Kérastase Résistance",  price:35, stock:3  },
  { id:4, name:"Λάκα Δυνατού Κρατήματος",brand:"Schwarzkopf OSiS+",     price:12, stock:20 },
  { id:5, name:"Αμπούλες Λάμψης",        brand:"Goldwell Elumen",       price:28, stock:2  },
  { id:6, name:"Leave-in Conditioner",   brand:"Moroccanoil",           price:32, stock:7  },
];

const INIT_APPTS = [
  { id:1, client:"Νίκος Παπαδόπουλος", phone:"697-1234567", svc:"Ανδρικό Κούρεμα",  staff:"Γιώργος",    date:"10/6", time:"10:00", dur:30,  status:"confirmed", pay:"paid",     amt:15,  hidden:false },
  { id:2, client:"Ελένη Σταματίου",    phone:"693-9876543", svc:"Βαφή Μαλλιών",     staff:"Αλεξάνδρα",  date:"10/6", time:"11:30", dur:90,  status:"confirmed", pay:"pending",  amt:60,  hidden:false },
  { id:3, client:"Κώστας (Αδελφός)",   phone:"699-1111111", svc:"Ανδρικό Κούρεμα",  staff:"Γιώργος",    date:"10/6", time:"13:00", dur:30,  status:"confirmed", pay:"free",     amt:0,   hidden:true  },
  { id:4, client:"Σοφία Αθανασίου",    phone:"694-5555555", svc:"Χτένισμα",          staff:"Μαρία",      date:"11/6", time:"09:30", dur:30,  status:"pending",   pay:"pending",  amt:20,  hidden:false },
  { id:5, client:"Δήμητρα Νικολάου",   phone:"698-7777777", svc:"Highlights",        staff:"Αλεξάνδρα",  date:"11/6", time:"14:00", dur:120, status:"confirmed", pay:"prepaid",  amt:80,  hidden:false },
  { id:6, client:"Αλέξης Φίλης",       phone:"695-2222222", svc:"Ανδρικό Κούρεμα",  staff:"Γιώργος",    date:"12/6", time:"11:00", dur:30,  status:"confirmed", pay:"pending",  amt:15,  hidden:false },
  { id:7, client:"Μαρία Κωνσταντίνου", phone:"691-3333333", svc:"Keratin Θεραπεία", staff:"Αλεξάνδρα",  date:"12/6", time:"13:00", dur:180, status:"confirmed", pay:"prepaid",  amt:120, hidden:false },
];

const STATUS_COLOR: Record<string,string> = { confirmed:"#16a34a", pending:"#d97706", completed:"#6b7280", cancelled:"#dc2626" };
const STATUS_LABEL: Record<string,string> = { confirmed:"Επιβεβαιωμένο", pending:"Αναμονή", completed:"Ολοκληρώθηκε", cancelled:"Ακυρώθηκε" };
const PAY_LABEL:   Record<string,string> = { paid:"Πληρώθηκε", pending:"Εκκρεμεί", prepaid:"Προπληρωμένο", free:"Δωρεάν" };

const NAV = [
  { id:"overview",      icon:"📊", label:"Επισκόπηση"  },
  { id:"appointments",  icon:"📅", label:"Ραντεβού"    },
  { id:"calendar",      icon:"🗓️",  label:"Ημερολόγιο"  },
  { id:"services",      icon:"✂️",  label:"Υπηρεσίες"  },
  { id:"products",      icon:"📦", label:"Προϊόντα"    },
  { id:"clients",       icon:"👥", label:"Πελάτες"     },
  { id:"stats",         icon:"📈", label:"Στατιστικά"  },
  { id:"settings",      icon:"⚙️",  label:"Ρυθμίσεις"  },
];

// ─── TABS ────────────────────────────────────────────────────

function Overview({ appts }: { appts: typeof INIT_APPTS }) {
  const today = appts.filter(a => a.date === "10/6");
  const revenue = appts.filter(a => a.pay !== "free").reduce((s,a) => s + a.amt, 0);
  const pending = appts.filter(a => a.pay === "pending").reduce((s,a) => s + a.amt, 0);

  return (
    <div style={{ padding:32 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:"0 0 4px" }}>{SALON.name}</h1>
      <p style={{ color:"#888", fontSize:14, margin:"0 0 28px" }}>Τρίτη, 10 Ιουνίου 2026</p>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:32 }}>
        {[
          { icon:"📅", val:today.length,         label:"Ραντεβού Σήμερα"      },
          { icon:"💰", val:`€${revenue}`,        label:"Εβδομαδιαία Έσοδα"    },
          { icon:"👥", val:6,                    label:"Ενεργοί Πελάτες"      },
          { icon:"⏳", val:`€${pending}`,        label:"Εκκρεμείς Πληρωμές"  },
        ].map(s => (
          <div key={s.label} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24 }}>
            <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
            <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:600, color:GOLD }}>{s.val}</div>
            <div style={{ fontSize:13, fontWeight:500, marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:20, margin:"0 0 16px" }}>Σημερινά Ραντεβού</h3>
        {today.map(a => (
          <div key={a.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0", borderBottom:"1px solid #f5f0e8", opacity:a.hidden ? .65 : 1 }}>
            <div style={{ fontSize:13, fontWeight:600, color:GOLD, minWidth:48 }}>{a.time}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:500 }}>{a.client}</div>
              <div style={{ fontSize:12, color:"#888" }}>{a.svc} · {a.staff}</div>
            </div>
            <div style={{ fontWeight:600 }}>€{a.amt}</div>
            <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:STATUS_COLOR[a.status]+"20", color:STATUS_COLOR[a.status] }}>
              {STATUS_LABEL[a.status]}
            </span>
            {a.hidden && <span style={{ fontSize:11, padding:"3px 8px", borderRadius:20, background:"#FEF3C7", color:"#92400E" }}>Κρυφό</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Appointments({ appts, setAppts, view }: { appts: typeof INIT_APPTS; setAppts: (a: typeof INIT_APPTS) => void; view: string }) {
  const [filter, setFilter] = useState("all");
  const visible = view === "reception" ? appts.filter(a => !a.hidden) : appts;
  const filtered = filter === "all" ? visible : filter === "hidden" ? appts.filter(a => a.hidden) : visible.filter(a => a.status === filter || (filter === "prepaid" && a.pay === "prepaid"));

  return (
    <div style={{ padding:32 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:0 }}>Ραντεβού</h1>
        <button style={{ padding:"10px 20px", background:GOLD, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13 }}>+ Νέο</button>
      </div>
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
        {["all","confirmed","pending","prepaid","hidden"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding:"7px 16px", borderRadius:20, fontSize:12, border:"1px solid", cursor:"pointer", fontFamily:"inherit",
            borderColor:filter===f ? GOLD : "#d0c8b8", background:filter===f ? GOLD : "#fff", color:filter===f ? "#fff" : "#666"
          }}>
            {f==="all"?"Όλα":f==="confirmed"?"Επιβεβαιωμένα":f==="pending"?"Αναμονή":f==="prepaid"?"Προπληρωμένα":"Κρυφά"}
          </button>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {filtered.map(a => (
          <div key={a.id} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:10, padding:"16px 20px", opacity:a.hidden?.72:1, borderLeft:`3px solid ${a.hidden?"#F59E0B":"transparent"}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
              <div style={{ minWidth:80, fontSize:13, fontWeight:600, color:"#555" }}>{a.date} {a.time}</div>
              <div style={{ flex:1, minWidth:160 }}>
                <div style={{ fontWeight:500 }}>{a.client}</div>
                <div style={{ fontSize:12, color:"#888" }}>{a.svc} · {a.staff} · {a.dur}λ</div>
              </div>
              <div style={{ fontWeight:600 }}>€{a.amt}</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:STATUS_COLOR[a.status]+"20", color:STATUS_COLOR[a.status] }}>{STATUS_LABEL[a.status]}</span>
                <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:"#F3F4F6", color:"#555" }}>{PAY_LABEL[a.pay]}</span>
                {a.hidden && <span style={{ fontSize:11, padding:"3px 8px", borderRadius:20, background:"#FEF3C7", color:"#92400E" }}>Κρυφό</span>}
              </div>
              {view === "owner" && (
                <button onClick={() => setAppts(appts.map(x => x.id===a.id ? {...x,hidden:!x.hidden} : x))}
                  style={{ padding:"5px 10px", fontSize:11, border:"1px solid #d0c8b8", borderRadius:6, cursor:"pointer", background:"#fff", fontFamily:"inherit" }}>
                  {a.hidden ? "👁️ Εμφάνιση" : "🙈 Απόκρυψη"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Calendar({ appts }: { appts: typeof INIT_APPTS }) {
  const days = ["Τετ 10/6","Πεμ 11/6","Παρ 12/6"];
  const hours = ["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"];
  const staffColors: Record<string,string> = { "Αλεξάνδρα":GOLD, "Μαρία":"#C4956A", "Γιώργος":"#6B7280" };

  return (
    <div style={{ padding:32 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:24 }}>Ημερολόγιο</h1>
      <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"60px repeat(3,1fr)", borderBottom:"1px solid #e8e0d0" }}>
          <div />
          {days.map(d => (
            <div key={d} style={{ padding:"12px 16px", fontWeight:600, fontSize:13, borderLeft:"1px solid #e8e0d0", color:"#333" }}>{d}</div>
          ))}
        </div>
        {hours.map(h => (
          <div key={h} style={{ display:"grid", gridTemplateColumns:"60px repeat(3,1fr)", borderBottom:"1px solid #f5f0e8", minHeight:52 }}>
            <div style={{ padding:"4px 8px", fontSize:11, color:"#aaa", paddingTop:8 }}>{h}</div>
            {days.map(d => {
              const dateStr = d.split(" ")[1];
              const appt = appts.find(a => a.date === dateStr && a.time === h);
              return (
                <div key={d} style={{ borderLeft:"1px solid #f5f0e8", padding:4, position:"relative" }}>
                  {appt && (
                    <div style={{ background:staffColors[appt.staff]+"22", border:`1px solid ${staffColors[appt.staff]}44`, borderLeft:`3px solid ${staffColors[appt.staff]}`, borderRadius:4, padding:"4px 8px" }}>
                      <div style={{ fontSize:11, fontWeight:600, color:staffColors[appt.staff] }}>{appt.client.split(" ")[0]}</div>
                      <div style={{ fontSize:10, color:"#888" }}>{appt.svc}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:16, marginTop:16 }}>
        {STAFF.map(s => (
          <div key={s.id} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"#666" }}>
            <div style={{ width:10, height:10, borderRadius:2, background:s.color }} />
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}

function Services() {
  const cats = [...new Set(SERVICES.map(s => s.cat))];
  return (
    <div style={{ padding:32 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:0 }}>Υπηρεσίες</h1>
        <button style={{ padding:"10px 20px", background:GOLD, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13 }}>+ Νέα Υπηρεσία</button>
      </div>
      {cats.map(cat => (
        <div key={cat} style={{ marginBottom:24 }}>
          <div style={{ fontSize:12, fontWeight:600, color:GOLD, letterSpacing:1, marginBottom:10 }}>{cat.toUpperCase()}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:10 }}>
            {SERVICES.filter(s => s.cat === cat).map(s => (
              <div key={s.id} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:10, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:500 }}>{s.name}</div>
                  <div style={{ fontSize:12, color:"#888", marginTop:2 }}>{s.dur} λεπτά</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:600, color:GOLD }}>€{s.price}</div>
                  <button style={{ fontSize:11, padding:"4px 8px", border:"1px solid #d0c8b8", borderRadius:6, cursor:"pointer", background:"#fff", fontFamily:"inherit" }}>✏️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Products() {
  return (
    <div style={{ padding:32 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:0 }}>Προϊόντα</h1>
        <button style={{ padding:"10px 20px", background:GOLD, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13 }}>+ Νέο Προϊόν</button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {PRODUCTS.map(p => (
          <div key={p.id} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:10, padding:"16px 20px", display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:500 }}>{p.name}</div>
              <div style={{ fontSize:12, color:"#888" }}>{p.brand}</div>
            </div>
            <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:20, fontWeight:600, color:GOLD }}>€{p.price}</div>
            <div style={{ minWidth:80, textAlign:"center" }}>
              <span style={{ fontSize:12, padding:"4px 12px", borderRadius:20, fontWeight:600,
                background: p.stock <= 3 ? "#FEF2F2" : p.stock <= 6 ? "#FEF3C7" : "#F0FDF4",
                color:      p.stock <= 3 ? "#DC2626" : p.stock <= 6 ? "#92400E" : "#16a34a"
              }}>
                {p.stock} τεμ.
              </span>
            </div>
            <button style={{ fontSize:11, padding:"4px 8px", border:"1px solid #d0c8b8", borderRadius:6, cursor:"pointer", background:"#fff", fontFamily:"inherit" }}>✏️</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Clients({ appts }: { appts: typeof INIT_APPTS }) {
  const clientMap: Record<string, { visits:number; total:number; last:string; phone:string }> = {};
  appts.filter(a => !a.hidden).forEach(a => {
    if (!clientMap[a.client]) clientMap[a.client] = { visits:0, total:0, last:"", phone:a.phone };
    clientMap[a.client].visits++;
    clientMap[a.client].total += a.amt;
    clientMap[a.client].last = a.date;
  });
  return (
    <div style={{ padding:32 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:24 }}>Πελάτες</h1>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {Object.entries(clientMap).map(([name, c]) => (
          <div key={name} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:10, padding:"16px 20px", display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ width:40, height:40, borderRadius:"50%", background:GOLD_L, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:600, color:GOLD, flexShrink:0 }}>
              {name.split(" ").map((n:string) => n[0]).slice(0,2).join("")}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:500 }}>{name}</div>
              <div style={{ fontSize:12, color:"#888" }}>{c.phone}</div>
            </div>
            <div style={{ textAlign:"center", minWidth:60 }}>
              <div style={{ fontWeight:600 }}>{c.visits}</div>
              <div style={{ fontSize:11, color:"#aaa" }}>επισκέψεις</div>
            </div>
            <div style={{ textAlign:"center", minWidth:70 }}>
              <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, fontWeight:600, color:GOLD }}>€{c.total}</div>
              <div style={{ fontSize:11, color:"#aaa" }}>σύνολο</div>
            </div>
            <div style={{ textAlign:"center", minWidth:60 }}>
              <div style={{ fontSize:12 }}>{c.last}</div>
              <div style={{ fontSize:11, color:"#aaa" }}>τελευταίο</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats({ appts }: { appts: typeof INIT_APPTS }) {
  const totalRevenue = appts.filter(a=>a.pay!=="free").reduce((s,a)=>s+a.amt,0);
  const paid = appts.filter(a=>a.pay==="paid"||a.pay==="prepaid").reduce((s,a)=>s+a.amt,0);
  const svcCount: Record<string,number> = {};
  appts.forEach(a => { svcCount[a.svc] = (svcCount[a.svc]||0)+1; });
  const maxCount = Math.max(...Object.values(svcCount));

  return (
    <div style={{ padding:32 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:24 }}>Στατιστικά</h1>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        {[
          { label:"Συνολικά Έσοδα",   val:`€${totalRevenue}` },
          { label:"Εισπραχθέντα",      val:`€${paid}` },
          { label:"Εκκρεμή",           val:`€${totalRevenue-paid}` },
          { label:"Σύνολο Ραντεβού",   val:appts.length },
        ].map(s => (
          <div key={s.label} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:20 }}>
            <div style={{ fontSize:12, color:"#888", marginBottom:6 }}>{s.label}</div>
            <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:28, fontWeight:600, color:GOLD }}>{s.val}</div>
          </div>
        ))}
      </div>
      <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, margin:"0 0 20px" }}>Δημοτικότητα Υπηρεσιών</h3>
        {Object.entries(svcCount).sort((a,b)=>b[1]-a[1]).map(([svc, cnt]) => (
          <div key={svc} style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
              <span>{svc}</span><span style={{ color:GOLD, fontWeight:600 }}>{cnt} κρατήσεις</span>
            </div>
            <div style={{ background:"#f5f0e8", borderRadius:4, height:8 }}>
              <div style={{ background:GOLD, borderRadius:4, height:8, width:`${(cnt/maxCount)*100}%`, transition:"width .5s" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div style={{ padding:32, maxWidth:560 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, marginBottom:24 }}>Ρυθμίσεις</h1>
      {[
        { label:"Στοιχεία Καταστήματος", items:[["Όνομα", SALON.name],["Διεύθυνση", SALON.address],["Τηλέφωνο", SALON.phone]] },
        { label:"Ενσωματώσεις", items:[["Google Calendar","✅ Ενεργό"],["Email (Resend)","✅ Ενεργό"],["WhatsApp","⚠️ Σε αναμονή"],["Stripe Payments","✅ Ενεργό"]] },
      ].map(section => (
        <div key={section.label} style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24, marginBottom:16 }}>
          <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:18, margin:"0 0 16px" }}>{section.label}</h3>
          {section.items.map(([k,v]) => (
            <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #f5f0e8", fontSize:14 }}>
              <span style={{ color:"#666" }}>{k}</span>
              <span style={{ fontWeight:500 }}>{v}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── MAIN ────────────────────────────────────────────────────
export default function OwnerDemo() {
  const [tab,     setTab]     = useState("overview");
  const [view,    setView]    = useState("owner");
  const [appts,   setAppts]   = useState(INIT_APPTS);

  const renderTab = () => {
    switch(tab) {
      case "overview":     return <Overview appts={appts} />;
      case "appointments": return <Appointments appts={appts} setAppts={setAppts} view={view} />;
      case "calendar":     return <Calendar appts={appts} />;
      case "services":     return <Services />;
      case "products":     return <Products />;
      case "clients":      return <Clients appts={appts} />;
      case "stats":        return <Stats appts={appts} />;
      case "settings":     return <Settings />;
      default:             return <Overview appts={appts} />;
    }
  };

  return (
    <div style={{ display:"flex", height:"100vh", fontFamily:"'Inter', sans-serif" }}>
      {/* SIDEBAR */}
      <aside style={{ width:200, background:"#111", display:"flex", flexDirection:"column", padding:"24px 0", flexShrink:0 }}>
        <div style={{ padding:"0 20px 20px", borderBottom:"1px solid #222" }}>
          <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:600, color:GOLD, letterSpacing:2 }}>
            SALON<span style={{ fontWeight:300 }}>OS</span>
          </div>
          <div style={{ fontSize:10, color:"#555", marginTop:2, letterSpacing:1 }}>DEMO — ΙΔΙΟΚΤΗΤΗΣ</div>
        </div>

        <nav style={{ flex:1, padding:"12px 0", overflowY:"auto" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setTab(n.id)} style={{
              display:"flex", alignItems:"center", gap:10, padding:"10px 20px",
              width:"100%", textAlign:"left", border:"none", cursor:"pointer", fontSize:13,
              fontFamily:"inherit", background:"transparent",
              color:     tab===n.id ? GOLD : "#aaa",
              borderLeft: tab===n.id ? `3px solid ${GOLD}` : "3px solid transparent",
            }}>
              <span>{n.icon}</span><span>{n.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ padding:"16px 20px", borderTop:"1px solid #222" }}>
          <div style={{ fontSize:11, color:"#555", marginBottom:8, letterSpacing:1 }}>ΠΡΟΒΟΛΗ</div>
          <div style={{ display:"flex", background:"#1e1e1e", borderRadius:8, padding:2 }}>
            {["owner","reception"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                flex:1, padding:"6px 4px", fontSize:10, border:"none", cursor:"pointer",
                borderRadius:6, fontFamily:"inherit",
                background: view===v ? GOLD : "transparent",
                color:      view===v ? "#fff" : "#666",
              }}>
                {v==="owner"?"Owner":"Reception"}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding:"12px 20px", borderTop:"1px solid #222" }}>
          <div style={{ fontSize:12, color:"#aaa" }}>Αλεξάνδρα Π.</div>
          <div style={{ fontSize:11, color:"#555" }}>Ιδιοκτήτρια</div>
          <Link href="/demo" style={{ display:"block", marginTop:8, fontSize:11, color:"#555", textDecoration:"none" }}>← Demo menu</Link>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex:1, overflowY:"auto", background:"#F7F5F2" }}>
        {view === "reception" && (
          <div style={{ background:"#FEF3C7", padding:"8px 24px", fontSize:12, color:"#92400E", borderBottom:"1px solid #FDE68A" }}>
            👁️ Προβολή Reception — τα κρυφά ραντεβού δεν εμφανίζονται
          </div>
        )}
        {renderTab()}
      </main>
    </div>
  );
}
