"use client";
const titles: Record<string, string> = {
  calendar:"Ημερολόγιο", services:"Υπηρεσίες",
  products:"Προϊόντα", clients:"Πελάτες", stats:"Στατιστικά"
};
export default function Page() {
  const route = "calendar";
  return (
    <div style={{ padding:32 }}>
      <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:32, fontWeight:400 }}>
        {titles[route]}
      </h1>
      <p style={{ color:"#888", marginTop:12 }}>Σελίδα υπό κατασκευή — Phase 3 🚧</p>
    </div>
  );
}
