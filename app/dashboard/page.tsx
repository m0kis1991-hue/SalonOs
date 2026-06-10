"use client";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase-browser";
import type { Appointment, Salon } from "@/lib/types";

const GOLD = "#9A7D3A";

interface Stats {
  todayCount:      number;
  weekRevenue:     number;
  uniqueClients:   number;
  pendingPayments: number;
}

function StatCard({ icon, value, label, sub }: { icon:string; value:string|number; label:string; sub?:string }) {
  return (
    <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24 }}>
      <div style={{ fontSize:24, marginBottom:8 }}>{icon}</div>
      <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:600, color:GOLD }}>{value}</div>
      <div style={{ fontSize:13, fontWeight:500, marginTop:4 }}>{label}</div>
      {sub && <div style={{ fontSize:12, color:"#888", marginTop:2 }}>{sub}</div>}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [salon,  setSalon]  = useState<Salon | null>(null);
  const [appts,  setAppts]  = useState<Appointment[]>([]);
  const [stats,  setStats]  = useState<Stats>({ todayCount:0, weekRevenue:0, uniqueClients:0, pendingPayments:0 });
  const [loading,setLoading]= useState(true);
  const sb = createClient();

  const load = useCallback(async () => {
    if (!user) return;
    try {
      // Get salon
      const { data: s } = await sb.from("salons").select("*").eq("owner_id", user.id).maybeSingle();
      setSalon(s);
      if (!s) { setLoading(false); return; }

      // Today's appointments
      const today = new Date().toISOString().split("T")[0];
      const { data: a } = await sb.from("appointments")
        .select("*")
        .eq("salon_id", s.id)
        .gte("starts_at", today + "T00:00:00")
        .lte("starts_at", today + "T23:59:59")
        .order("starts_at");
      setAppts(a ?? []);

      // Stats
      const weekAgo = new Date(Date.now() - 7*86400000).toISOString();
      const { data: weekAppts } = await sb.from("appointments")
        .select("service_price, payment_status, client_id")
        .eq("salon_id", s.id).eq("status", "completed").gte("starts_at", weekAgo);

      const { data: pending } = await sb.from("appointments")
        .select("service_price")
        .eq("salon_id", s.id).eq("payment_status", "pending").neq("status", "cancelled");

      const uniqueIds = new Set((weekAppts ?? []).map(a => a.client_id).filter(Boolean));
      setStats({
        todayCount:      (a ?? []).length,
        weekRevenue:     (weekAppts ?? []).reduce((s, a) => s + (a.service_price ?? 0), 0),
        uniqueClients:   uniqueIds.size,
        pendingPayments: (pending ?? []).reduce((s, a) => s + (a.service_price ?? 0), 0),
      });
    } finally {
      setLoading(false);
    }
  }, [user, sb]);

  useEffect(() => { load(); }, [load]);

  // Real-time subscription
  useEffect(() => {
    if (!salon) return;
    const ch = sb.channel(`appts:${salon.id}`)
      .on("postgres_changes", { event:"*", schema:"public", table:"appointments", filter:`salon_id=eq.${salon.id}` },
        () => load()
      ).subscribe();
    return () => { sb.removeChannel(ch); };
  }, [salon, sb, load]);

  if (loading) return <div style={{ padding:40, color:"#888" }}>Φόρτωση…</div>;

  if (!salon) return (
    <div style={{ padding:40 }}>
      <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:28, marginBottom:16 }}>Καλωσήρθες! 👋</h2>
      <p style={{ color:"#666", marginBottom:24 }}>Δεν έχεις ακόμα κομμωτήριο. Ας το ρυθμίσουμε.</p>
      <a href="/dashboard/settings" style={{ padding:"12px 24px", background:GOLD, color:"#fff", borderRadius:8, textDecoration:"none", fontSize:14 }}>
        Ρύθμιση Κομμωτηρίου →
      </a>
    </div>
  );

  const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("el-GR", { hour:"2-digit", minute:"2-digit" });
  const statusColors: Record<string, string> = {
    confirmed:"#16a34a", pending:"#d97706", completed:"#6b7280", cancelled:"#dc2626"
  };
  const statusLabels: Record<string, string> = {
    confirmed:"Επιβεβαιωμένο", pending:"Αναμονή", completed:"Ολοκληρώθηκε", cancelled:"Ακυρώθηκε"
  };

  return (
    <div style={{ padding:32 }}>
      {/* Header */}
      <div style={{ marginBottom:28 }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400, margin:0 }}>
          {salon.name}
        </h1>
        <p style={{ color:"#888", fontSize:14, margin:"4px 0 0" }}>
          {new Date().toLocaleDateString("el-GR", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:32 }}>
        <StatCard icon="📅" value={stats.todayCount} label="Ραντεβού Σήμερα" />
        <StatCard icon="💰" value={`€${stats.weekRevenue.toFixed(0)}`} label="Έσοδα Εβδομάδας" />
        <StatCard icon="👥" value={stats.uniqueClients} label="Πελάτες (7 μέρες)" />
        <StatCard icon="⏳" value={`€${stats.pendingPayments.toFixed(0)}`} label="Εκκρεμείς Πληρωμές" />
      </div>

      {/* Today's appointments */}
      <div style={{ background:"#fff", border:"1px solid #e8e0d0", borderRadius:12, padding:24 }}>
        <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:20, margin:"0 0 16px", fontWeight:500 }}>
          Σημερινά Ραντεβού
        </h3>
        {appts.length === 0 ? (
          <div style={{ color:"#aaa", fontSize:14, textAlign:"center", padding:"24px 0" }}>
            Δεν υπάρχουν ραντεβού για σήμερα
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {appts.map(a => (
              <div key={a.id} style={{ display:"flex", alignItems:"center", gap:16, padding:"12px 16px", background:"#FAFAF8", borderRadius:8, opacity: a.is_hidden ? 0.7 : 1 }}>
                <div style={{ fontSize:13, fontWeight:600, color:GOLD, minWidth:48 }}>{fmtTime(a.starts_at)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, fontSize:14 }}>{a.client_name}</div>
                  <div style={{ fontSize:12, color:"#888" }}>{a.service_name} · {a.staff_name ?? "—"}</div>
                </div>
                <div style={{ fontSize:13, fontWeight:600 }}>€{a.service_price}</div>
                <div style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background: statusColors[a.status] + "20", color: statusColors[a.status] }}>
                  {statusLabels[a.status] ?? a.status}
                </div>
                {a.is_hidden && <div style={{ fontSize:11, padding:"3px 8px", borderRadius:20, background:"#FEF3C7", color:"#92400E" }}>Κρυφό</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div style={{ display:"flex", gap:12, marginTop:20, flexWrap:"wrap" }}>
        {[
          { href:"/dashboard/appointments", label:"+ Νέο Ραντεβού", primary:true },
          { href:"/dashboard/services",     label:"Διαχείριση Υπηρεσιών", primary:false },
          { href:"/dashboard/stats",        label:"Στατιστικά", primary:false },
        ].map(a => (
          <a key={a.href} href={a.href} style={{
            padding:"10px 20px", borderRadius:8, textDecoration:"none", fontSize:13, fontWeight:500,
            background: a.primary ? GOLD : "#fff",
            color:      a.primary ? "#fff" : "#444",
            border:     a.primary ? "none" : "1px solid #d0c8b8",
          }}>
            {a.label}
          </a>
        ))}
      </div>
    </div>
  );
}
