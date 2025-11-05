"use client"

import { useRouter, useParams } from "next/navigation";
import { use, useState, useEffect } from "react";
import EditAgendaForm from "@/src/components/EditAgendaForm";
import type { Metadata, ResolvingMetadata } from 'next'

export default function EditAgendaPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // const params = useParams<{ id: string }>()
  const router = useRouter(); 
  const { id } = use(params);
  const idAgenda = Number(id)
  // const idAgenda = router.query.id; 
  // let idAgenda = params.id;
  if (isNaN(Number(idAgenda)) || !idAgenda) router.push("/agenda/kelola");

  const [agenda, setAgenda] = useState<{
    idAgenda: number;
    nama: string;
    waktuMulai: string;
    deskripsi?: string | "";
  }| any >( null );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/agenda/edit/${idAgenda}`);
        const data = res.ok ? await res.json() : { agenda: [] };
      
        if (data.agenda) setAgenda(data.agenda);
        console.log("Agendanya mana: ",agenda)
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  return (
    <>
      <h1 className="!font-bold mb-5">Edit agenda</h1>
      <EditAgendaForm
        agenda={agenda}
        linkOnSuccess="/agenda/kelola"
        linkOnCancel="/agenda/kelola"
      />
    </>
  )
}