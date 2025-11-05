"use client";
import { createContext, useContext, useEffect, useState } from "react";

const AgendaContext = createContext<{ 
  agendaList: any[]; 
  setUpdateTime: React.Dispatch<React.SetStateAction<Date | null>>
  setAgendaDate: React.Dispatch<React.SetStateAction<Date | null>>
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
} | undefined>(undefined);

export function AgendaProvider({ children, agendaList, setUpdateTime, setAgendaDate, setLoading }: {
  children: React.ReactNode, 
  agendaList: any[], 
  setUpdateTime: React.Dispatch<React.SetStateAction<Date | null>>
  setAgendaDate: React.Dispatch<React.SetStateAction<Date | null>>
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
}) {

  return (
    <AgendaContext.Provider value={{ agendaList, setUpdateTime, setAgendaDate, setLoading }}>
      {children}
    </AgendaContext.Provider>
  );
}

// Hook umum (kalau mau langsung ambil semua)
export function useAgendaContext() {
  const context = useContext(AgendaContext);
  if (!context) throw new Error("useAgendaContext harus dipakai di dalam <AgendaProvider>");
  return context;
}

// Hook khusus buat agenda
export function useAgenda() {
  // const context = useAgendaContext();
  return useAgendaContext().agendaList;
}

// Hook khusus buat setUpdateTime
export function useSetUpdateTime() {
  // const context = useAgendaContext();
  return useAgendaContext().setUpdateTime;
}

// Hook khusus buat setAgendaDate
export function useSetAgendaDate() {
  // const context = useAgendaContext();
  return useAgendaContext().setAgendaDate;
}

// Hook khusus buat setLoading
export function useSetLoading() {
  // const context = useAgendaContext();
  return useAgendaContext().setLoading;
}
