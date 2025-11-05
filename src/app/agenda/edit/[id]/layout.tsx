import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit agenda - JTI Polinema",
  description: "Halaman untuk mengubah detail agenda | Jurusan Teknologi Informasi - Polinema",
  // icons: {
  //   icon: "/logo_jti-removebg-preview-150x150.png",
  // }
};

export default function EditAgendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      { children }
    </>
  );
}
