"use client";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase-browser";
import type { Appointment, ApptStatus } from "@/lib/types";

const GOLD = "#9A7D3A";

type Filter = "all" | ApptStatus | "hidden" | "prepaid";

const STATUS_LABEL: Record<string, string> = {
  pending:"Αναμονή", confirmed:"Επιβεβαιωμένο",
  completed:"Ολοκληρώθηκε", cancelled:"Ακυρώθηκε", no_show:"Δεν ήρθε"
};
const STATUS_COLOR: Record<string, string> = {
  pending:"#d97706", confirmed:"#16a34a",
  completed:"#6b7280", cancelled:"#dc2626", no_show:"#9333ea"
};
const PAY_LABEL: Record<string, string> = {
  pending:"Εκκρεμεί", paid:"Πληρώθηκε",
  prepaid:"Προπληρωμένο", free:"Δωρεάν", refunded:"Επιστροφή"
};

export default function AppointmentsPage() {
  const { user } = useAuth();
  const [salonId, setSalonId] = useState<string|null>(null);
  const [appts,  setAppts]   = useState<Appointment[]>([]);
  const [filter, setFilter]  = useState<Filter>("all");
  const [loading, setLoading]= useState(true);
  const sb = createClient();

  const load = useCallback(async () => {
    if (!user) return;
    const { data: s } = await sb.from("salons").select("id").eq("owner_id", user.id).maybeSingle();
    if (!s) { setLoading(false); return; }
    setSalonId(s.id);

    const { data } = await sb.from("appointments")
      .select("*")
      .eq("salon_id", s.id)
      .order("starts_at", { ascending: false })
      .limit(100);
    setAppts(data ?? []);
    setLoading(false);
  }, [user, sb]);

  useEffect(() => { load(); }, [load]);

  const toggle = async (id: string, hidden: boolean) => {
    await sb.from("appointments").update({ is_hidden: hidden }).eq("id", id);
    setAppts(p => p.map(a => a.id === id ? {...a, is_hidden: hidden} : a));
  };

  const updateStatus = async (id: string, status: ApptStatus) => {
    await sb.from("appointments").update({ status }).eq("id", id);
    setAppts(p => p.map(a => a.id === id ? {...a, status} : a));
  };

  const del = async (id: string) => {
    if (!confirm("Διαγραφή ραντεβού;")) return;
    await sb.from("appointments").delete().eq("id", id);
    setAppts(p => p.filter(a => a.id !== id));
  };

  const filtered = appts.filter(a => {
    if (filter === "all")     return true;
    if (filter === "hidden")  return a.is_hidden;
    if (filter === "prepaid") return a.payment_status === "prepaid";
    return a.status === filter;
  });

  const fmtDT = (iso: string) => new Date(iso).toLocaleString("el-GR", { day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit" });

  const FILTERS: { key: Filter; label: string }[] = [
    {key:"all",label:"Όλα"},
    {key:"confirmed",label:"Επιβεβαιωμένα"},
    {key:"pending",label:"Αναμονή"},
    {key:"prepaid",label:"Προπληρωμένα"},
    {key:"hidden",label:"Κρυφά"},
    {key:"completed",label:"Ολοκληρώθηκαν"},
  ];

  return (
    <div style={{ padding:32 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:0 }}>Ραντεβού</h1>
        <button style={{ padding:"10px 20px", background:GOLD, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontSize:13, fontFamily:"inherit" }}>
          + Νέο Ραντεβού
        </button>
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
        {FILTERS.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding:"7px 16px", borderRadius:20, fontSize:12, border:"1px solid",
            cursor:"pointer", fontFamily:"inherit",
            borderColor: filter===f.key ? GOLD : "#d0c8b8",
            background:  filter===f.key ? GOLD : "#fff",
            color:       filter===f.key ? "#fff" : "#666",
          }}>
            {f.label}
            {f.key !== "all" && ` (${f.key==="hidden" ? appts.filter(a=>a.is_hidden).length : f.key==="prepaid" ? appts.filter(a=>a.payment_status==="prepaid").length : appts.filter(a=>a.status===f.key).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ color:"#888", padding:"40px 0", textAlign:"center" }}>Φόρτωση…</div>
      ) : filtered.length === 0 ? (
        <div style={{ color:"#aaa", padding:"40px 0", textAlign:"center" }}>Δεν βρέθηκαν ραντεβού</div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {filtered.map(a => (
            <div key={a.id} style={{
              background:"#fff", border:"1px solid #e8e0d0", borderRadius:10,
              padding:"16px 20px", opacity: a.is_hidden ? 0.72 : 1,
              borderLeft: a.is_hidden ? "3px solid #F59E0B" : "3px solid transparent"
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                <div style={{ minWidth:110, fontSize:13, fontWeight:600, color:"#555" }}>{fmtDT(a.starts_at)}</div>
                <div style={{ flex:1, minWidth:160 }}>
                  <div style={{ fontWeight:500 }}>{a.client_name}</div>
                  <div style={{ fontSize:12, color:"#888" }}>{a.service_name} · {a.staff_name ?? "—"} · {a.service_duration}λ</div>
                </div>
                <div style={{ fontWeight:600, minWidth:50, textAlign:"right" }}>€{a.service_price}</div>
                <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
                  <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:(STATUS_COLOR[a.status]||"#888")+"20", color:STATUS_COLOR[a.status]||"#888" }}>
                    {STATUS_LABEL[a.status]||a.status}
                  </span>
                  <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:"#F3F4F6", color:"#555" }}>
                    {PAY_LABEL[a.payment_status]||a.payment_status}
                  </span>
                  {a.is_hidden && <span style={{ fontSize:11, padding:"3px 8px", borderRadius:20, background:"#FEF3C7", color:"#92400E" }}>Κρυφό</span>}
                </div>
                {/* Actions */}
                <div style={{ display:"flex", gap:6 }}>
                  {a.status === "confirmed" && (
                    <button onClick={() => updateStatus(a.id, "completed")} title="Ολοκλήρωση"
                      style={{ padding:"5px 10px", fontSize:11, border:"1px solid #d0c8b8", borderRadius:6, cursor:"pointer", background:"#fff", fontFamily:"inherit" }}>
                      ✓ Τέλος
                    </button>
                  )}
                  <button onClick={() => toggle(a.id, !a.is_hidden)} title={a.is_hidden ? "Εμφάνιση" : "Απόκρυψη"}
                    style={{ padding:"5px 10px", fontSize:11, border:"1px solid #d0c8b8", borderRadius:6, cursor:"pointer", background:"#fff", fontFamily:"inherit" }}>
                    {a.is_hidden ? "👁️" : "🙈"}
                  </button>
                  <button onClick={() => del(a.id)} title="Διαγραφή"
                    style={{ padding:"5px 10px", fontSize:11, border:"1px solid #FCA5A5", borderRadius:6, cursor:"pointer", background:"#FEF2F2", color:"#DC2626", fontFamily:"inherit" }}>
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
