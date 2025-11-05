"use client";
import type { Metadata } from "next";
// import Nav from "@src/components/header";
import { useEffect, useState } from "react";
import { AgendaProvider } from "@/src/components/AgendaProvider";
import { useRouter } from "next/navigation";

// export const metadata: Metadata = {
//   title: "Agenda - JTI Polinema",
//   description: "Halaman untuk menambahkan agenda | Jurusan Teknologi Informasi - Polinema",
//   // icons: {
//   //   icon: "/logo_jti-removebg-preview-150x150.png",
//   // }
// };

export default function AgendaLayout({ children }: { children: React.ReactNode }) {
  const [updateTime, setUpdateTime] = useState<Date | null>(null);
  const [agenda, setAgenda] = useState<any[]>([]);
  const [agendaDate, setAgendaDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [ modalItem, setModalItem ] = useState<string|null>(null);
  const [itemIdDelete, setItemIdDelete] = useState<string | null>(null);
  const router = useRouter();
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/agenda?date=${agendaDate}`);
        const data = res.ok ? await res.json() : { agenda: [] };

        // if (data.agenda?.length) setAgenda(data.agenda);
        // Selalu update state, bahkan kalau kosong
        setAgenda(data.agenda || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [updateTime, agendaDate]);

  const handleDelete = async (id: string | null) => {
    if (!id) return;
    // if (!confirm("Yakin ingin menghapus agenda ini?")) return;

    try {
      await fetch(`http://localhost:3000/api/agenda/edit/${id}`, {
        method: "DELETE",
      });

      setUpdateTime(new Date());

    } catch (err) {
      console.error(err);
      
    } finally {
      setItemIdDelete(null);
      setModalItem(null);
      
      setShowModal(false);
    }
  };

  return (
    <>
      <AgendaProvider agendaList={agenda} setUpdateTime={setUpdateTime} setAgendaDate={setAgendaDate} setLoading={setLoading}>
        {/* <Nav /> */}
        <main className="h-[90vh] flex justify-center bg-gray-100 py-5">
          <div className="flex w-full md:w-[95%] gap-8">
            <div className="flex-[1] bg-white rounded-md shadow border-l-4 border-l-[#019EF3] p-5">
              {children}
            </div>
            <div className="flex-[2] bg-white rounded-md shadow border-l-4 border-l-[#019EF3] p-5">
              
              <h2 className="text-lg !font-bold mb-4">Informasi Agenda</h2>
              {loading ? (
                <p className="">Memuat agenda ...</p>
              ) : agenda.length === 0 ? (
                <p className="text-gray-400">Agenda kosong</p>
              ) : (
                <ul className="list-disc list-inside space-y-2 mx-5">
                  {agenda.map((item) => (
                    <li key={item.idAgenda} className="mb-3">
                      <div className="flex items-center">
                        <span className="!font-semibold">{item.nama}</span>
                        <div className="flex gap-1 !items-center ml-3">
                        <span className="text-base">&#91;</span>
                          <button
                            className=""
                            onClick={() => router.push(`/agenda/edit/${item.idAgenda}`)}
                          >
                            <span className="text-xs text-[#3366cc]">Edit</span>
                          </button>
                          <span className="text-xs">|</span>
                          <button
                            className=""
                            onClick={() => {
                              if (!item.idAgenda) return;
                              setItemIdDelete(item.idAgenda);
                              setModalItem(item.nama);
                              setShowModal(true);
                              // handleDelete(item.id)
                            }}
                          >
                            <span className="text-xs text-[#3366cc]">Hapus</span>
                          </button>
                          <span className="text-base">&#93;</span>
                        </div>
                      </div>
                      {(item.deskripsi != '' && item.deskripsi != null) ? (
                        <p className="text-gray-600">{item.deskripsi}</p>
                      ) : <></>
                      }
                    </li>
                  ))}
                </ul>
              )}

              {/* Modal Konfirmasi */}
              {showModal && (
                <div className="modal is-active">
                  <div className="modal-background" onClick={() => setShowModal(false)}></div>
                  <div className="modal-card">
                    <header className="modal-card-head">
                      <p className="modal-card-title">Konfirmasi Hapus</p>
                      <button className="delete" aria-label="close" onClick={() => setShowModal(false)}></button>
                    </header>
                    <section className="modal-card-body">
                      Yakin ingin menghapus agenda ini?
                      <p className="font-semibold">{modalItem}</p>
                    </section>
                    <footer className="modal-card-foot flex justify-end gap-2">
                      <button className="button is-danger" onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(itemIdDelete!);
                      }}>
                        Ya, hapus
                      </button>
                      <button className="button" onClick={() => {
                        setItemIdDelete(null);
                        setModalItem(null);
                        setShowModal(false)
                      }}>
                        Batal
                      </button>
                    </footer>
                  </div>
                </div>
              )}
            
            </div>
          </div>
        </main>
      </AgendaProvider>
    </>
  );
}
