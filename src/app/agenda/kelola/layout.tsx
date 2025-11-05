import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kelola agenda - JTI Polinema",
  description: "Halaman untuk menambahkan agenda | Jurusan Teknologi Informasi - Polinema",
  // icons: {
  //   icon: "/logo_jti-removebg-preview-150x150.png",
  // }
};

export default function TambahAgendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      { children }
    </>
  );
}
