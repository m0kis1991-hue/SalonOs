import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "SalonOS — Διαχείριση Κομμωτηρίου",
  description: "Σύγχρονη πλατφόρμα διαχείρισης κομμωτηρίου για την ελληνική αγορά",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAFAF8] text-[#1a1a1a]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
