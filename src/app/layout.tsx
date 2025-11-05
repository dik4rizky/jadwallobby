import type { Metadata } from "next";
import "./globals.css"; // <-- Pastikan baris ini ada
import Nav from "@src/components/header";
import UserProvider from '@src/components/UserProvider'; // Import Client Component Wrapper

export const metadata: Metadata = {
  title: "Jadwal MK - JTI Polinema",
  description: "Berisi daftar jadwal mata kuliah semester ganjil 2025/2026 di Jurusan Teknologi Informasi Polinema",
  icons: {
    icon: "/logo_jti-removebg-preview-150x150.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let userData = {id: 1, name: "Admin"}
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-[cornsilk]">
        <UserProvider userData={userData}>
          <Nav />
          {children} 
        </UserProvider>
      </body>
    </html>
  );
}
