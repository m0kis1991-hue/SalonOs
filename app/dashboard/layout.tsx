"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#9A7D3A";

const NAV = [
  { href:"/dashboard",              icon:"📊", label:"Επισκόπηση" },
  { href:"/dashboard/appointments", icon:"📅", label:"Ραντεβού" },
  { href:"/dashboard/calendar",     icon:"🗓️",  label:"Ημερολόγιο" },
  { href:"/dashboard/services",     icon:"✂️",  label:"Υπηρεσίες" },
  { href:"/dashboard/products",     icon:"📦", label:"Προϊόντα" },
  { href:"/dashboard/clients",      icon:"👥", label:"Πελάτες" },
  { href:"/dashboard/stats",        icon:"📈", label:"Στατιστικά" },
  { href:"/dashboard/settings",     icon:"⚙️",  label:"Ρυθμίσεις" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, loading, signOut } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();
  const [viewMode, setViewMode] = useState<"owner"|"reception">("owner");

  useEffect(() => {
    if (!loading && !user) router.push("/auth");
  }, [user, loading, router]);

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", fontFamily:"'Cormorant Garamond', serif", fontSize:24, color:GOLD }}>
      SalonOS…
    </div>
  );
  if (!user) return null;

  return (
    <div style={{ display:"flex", height:"100vh", fontFamily:"'Inter', sans-serif" }}>
      {/* SIDEBAR */}
      <aside style={{ width:200, background:"#111", display:"flex", flexDirection:"column", padding:"24px 0", flexShrink:0 }}>
        <div style={{ padding:"0 20px 24px", borderBottom:"1px solid #2a2a2a" }}>
          <div style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:600, color:GOLD, letterSpacing:2 }}>
            SALON<span style={{ fontWeight:300 }}>OS</span>
          </div>
          <div style={{ fontSize:11, color:"#666", marginTop:2 }}>v0.2 · Beta</div>
        </div>

        <nav style={{ flex:1, padding:"16px 0", overflowY:"auto" }}>
          {NAV.map(n => {
            const active = pathname === n.href;
            return (
              <Link key={n.href} href={n.href} style={{
                display:"flex", alignItems:"center", gap:10,
                padding:"10px 20px", textDecoration:"none", fontSize:13,
                color: active ? GOLD : "#aaa",
                background: active ? "rgba(154,125,58,0.12)" : "transparent",
                borderLeft: active ? `3px solid ${GOLD}` : "3px solid transparent",
              }}>
                <span>{n.icon}</span>
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* View mode toggle */}
        <div style={{ padding:"16px 20px", borderTop:"1px solid #2a2a2a" }}>
          <div style={{ fontSize:11, color:"#666", marginBottom:8 }}>ΠΡΟΒΟΛΗ</div>
          <div style={{ display:"flex", background:"#1e1e1e", borderRadius:8, padding:2 }}>
            {(["owner","reception"] as const).map(v => (
              <button key={v} onClick={() => setViewMode(v)} style={{
                flex:1, padding:"6px 4px", fontSize:11, border:"none", cursor:"pointer",
                borderRadius:6, fontFamily:"inherit",
                background: viewMode===v ? GOLD : "transparent",
                color: viewMode===v ? "#fff" : "#888",
              }}>
                {v === "owner" ? "Owner" : "Reception"}
              </button>
            ))}
          </div>
        </div>

        {/* User */}
        <div style={{ padding:"16px 20px", borderTop:"1px solid #2a2a2a" }}>
          <div style={{ fontSize:12, color:"#aaa", marginBottom:2 }}>{profile?.full_name ?? user.email}</div>
          <div style={{ fontSize:11, color:"#666", marginBottom:10, textTransform:"capitalize" }}>{profile?.role ?? "—"}</div>
          <button onClick={signOut} style={{
            fontSize:12, color:"#888", background:"none", border:"1px solid #333",
            padding:"5px 12px", borderRadius:6, cursor:"pointer", fontFamily:"inherit", width:"100%"
          }}>
            Αποσύνδεση
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex:1, overflowY:"auto", background:"#F7F5F2" }}>
        {children}
      </main>
    </div>
  );
}
