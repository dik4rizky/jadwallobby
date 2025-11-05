"use client"; // Komponen ini menerima props yang reaktif (time)

import React, { RefObject } from 'react';
import Jadwal from '@src/types/jadwal-type';
import { useEffect, useRef, useState } from "react";

// 1. Definisikan tipe untuk props yang diterima dari HomePage
interface ScheduleTableProps {
  loading: boolean;
  jadwal: Jadwal[];
  time: Date | undefined;
}

// 2. Terima props
const ScheduleTable: React.FC<ScheduleTableProps> = ({ loading, jadwal, time }) => {
  const tableRef = useRef<HTMLDivElement>(null);

  // --- Auto-scroll ke bawah terus balik ke atas ---
  useEffect(() => {
    const container = tableRef.current;
    if (!container) return;

    const rowHeight = 40 * 4; // kira-kira tinggi 4 baris
    const duration = 5000; // scroll tiap 5 detik

    const interval = setInterval(() => {
      if (!container) return;

      // kalau udah di bawah banget, reset ke atas
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
        container.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ top: rowHeight, behavior: "smooth" });
      }
    }, duration);

    return () => clearInterval(interval);
  }, [jadwal]);

  return (
    // 3. Pindahkan JSX tabel ke sini
    <div
      ref={tableRef} // Gunakan ref yang dioper dari parent
      className="h-full w-full overflow-y-auto pl-2 pr-1 scroll-smooth"
    >
      <table className="table is-fullwidth">
        <thead className="sticky top-0 !border-b-2 !border-gray-300 !bg-white">
          <tr>
            <th className="!text-center">No.</th>
            <th className="!text-center">Jam</th>
            <th>Ruang</th>
            <th>Kelas</th>
            <th>MK</th>
            <th>Dosen</th>
          </tr>
        </thead>
        <tbody>
          {/* 4. Semua logic di sini sekarang menggunakan props, bukan state */}
          {loading ? (
            <tr>
              <td colSpan={6} className="!text-center py-4">
                Memuat jadwal ...
              </td>
            </tr>
          ) : jadwal.filter(item => {
              if (!time) return false;
              const [hours, minutes, seconds] = item.jamSelesai.split(':').map(Number);
              const endTime = new Date(time);
              endTime.setHours(hours, minutes, seconds, 0);
              return endTime > time;
            }).length === 0 ? (
            <tr>
              <td colSpan={6} className="!text-center py-4 !text-gray-400">
                Jadwal kosong
              </td>
            </tr>
          ) : (
            jadwal
              .filter(item => {
                if (!time) return false;
                const [hours, minutes, seconds] = item.jamSelesai.split(':').map(Number);
                const endTime = new Date(time);
                endTime.setHours(hours, minutes, seconds, 0);
                return endTime > time;
              })
              .map((item, index) => {
                const [startH, startM, startS] = item.jamMulai.split(':').map(Number);
                const startTime = new Date(time!);
                startTime.setHours(startH, startM, startS, 0);
                const isActive = time && startTime <= time;

                return (
                  <tr key={ item.id } className={ isActive 
                    ? "!text-[#0284c7] hover:!bg-blue-200 !font-medium"
                    :"hover:!bg-gray-50"
                  }>
                    <td className="!text-inherit border-r border-gray-300 !text-right">{index + 1}.</td>
                    <td className="!text-inherit">{`${item.jamMulai.slice(0, 5)}-${item.jamSelesai.slice(0, 5)}`}</td>
                    <td className="!text-inherit">{item.kodeRuang}</td>
                    <td className="!text-inherit">{item.kodeKelas}</td>
                    <td className="!text-inherit">{item.mk}</td>
                    <td className="!text-inherit">{item.dosen}</td>
                  </tr>
                );
              })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleTable;