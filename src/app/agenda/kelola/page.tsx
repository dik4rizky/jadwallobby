"use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
import AgendaForm from "@/src/components/AgendaForm";
import type { Metadata, ResolvingMetadata } from 'next'

export default function AddJadwalPage() {

  return (
    <>
      <h1 className="!font-bold mb-5">Tambah agenda</h1>
      <AgendaForm
        linkOnSuccess="/agenda/kelola"
        linkOnCancel="/"
      />
    </>
  );
}
