"use client";

import { useEffect, useRef, useState } from "react";
import Jadwal from "@src/types/jadwal-type";
import Agenda from "@src/types/agenda-type";
import Nav from "@src/components/header";
import ScheduleTable from "@src/components/TabelJadwal";
import { useRouter } from "next/navigation";
// import { useUser } from '@src/components/UserProvider';

export default function HomePage() {
  const router = useRouter();

  const [jadwal, setJadwal] = useState<Jadwal[]>([]);
  const [time, setTime] = useState<Date>();
  const [agenda, setAgenda] = useState<Agenda[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // const user = useUser(); // Mengambil data dari Context

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/jadwal");
        const data = res.ok ? await res.json() : { jadwal: [], agenda: [] };

        if (data.jadwal?.length) setJadwal(data.jadwal);
        if (data.agenda?.length) setAgenda(data.agenda);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* 10-vh */}
      {/* <Nav /> */}

      {/* 90-vh */}
      <main className="h-[90vh] flex justify-center bg-gray-100 py-5">
        <div className="flex w-full md:w-[95%] gap-8">
          {/* Kolom kiri (2/3) */}
          <div className="flex-[2] bg-white rounded-md shadow border-l-4 border-l-[#019EF3] py-2">
            <ScheduleTable
              loading={loading}
              jadwal={jadwal}
              time={time}
            />
          </div>

          {/* Kolom kanan (1/3) */}
          <div className="flex-[1] bg-white rounded-md shadow border-l-4 border-l-[#019EF3] p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="!font-bold">Agenda</h2>
              <button className="button is-small"
                onClick={e => router.push('/agenda/kelola')
                }>

                <span className="icon is-normal">
                  <i className="fa-solid fa-pen-to-square"></i>
                </span>
                <span>Manage</span>
              </button>
            </div>
            {loading ? (
              <p className="">Memuat agenda ...</p>
            ) : agenda.length === 0 ? (
              <p className="text-gray-400">Agenda kosong</p>
            ) : (
              <ul className="!list-disc !list-inside space-y-1">
                {agenda.map((item, index) => (
                  <li key={item.id}>{item.nama}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
