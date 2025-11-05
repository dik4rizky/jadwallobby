"use client"
// import { useState } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
// import { useSetAgendaDate } from "./AgendaProvider";
import { useSetUpdateTime } from "./AgendaProvider";

export default function EditAgendaForm({ agenda, linkOnSuccess, linkOnCancel }: {
  linkOnSuccess: string | "/";
  linkOnCancel: string | "/";
  // loading?: boolean| false;
  agenda: {
    idAgenda: number;
    nama: string;
    waktuMulai: string;
    deskripsi?: string | "";
  };
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false); // ⬅️ state loading
  // const setAgendaDate = useSetAgendaDate();
  const setUpdateTime = useSetUpdateTime();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true); // ⬅️ mulai loading

    const formData = new FormData(e.currentTarget);
    const data = {
      idAgenda: agenda.idAgenda,
      nama: formData.get("nama"),
      waktuMulai: formData.get("waktu"),
      deskripsi: formData.get("deskripsi"),
    };

    try {
      const res = await fetch(`/api/agenda/edit/${agenda.idAgenda}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.message || "Terjadi kesalahan tak terduga");
        setLoading(false); // ⬅️ stop loading kalau gagal
        return;
      }
    //   setAgendaDate(new Date())
      setUpdateTime(new Date());
      router.push( linkOnSuccess ); // redirect ke halaman utama
    } catch (err) {
      console.error(err);
      setError("Data tidak berhasil dikirim. Silakan coba lagi.");
      setLoading(false); // ⬅️ stop loading kalau error
    }
  };

  const handleCancel = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    router.push( linkOnCancel );
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label className="label !font-normal" htmlFor="nama">Nama agenda</label>
        <div className="control">
          <input
            name="nama"
            className="input"
            type="text"
            placeholder={loading ? "Memuat nama agenda.." : "Masukkan nama agenda"}
            defaultValue={loading ? "" : (agenda?.nama || "")}
            required
          />
        </div>
      </div>
      <div className="field">
        <label className="label" htmlFor="waktu">Waktu</label>
        <div className="control">
          <input
            name="waktu"
            className="input"
            type="datetime-local"
            placeholder="Text input"
            required
            defaultValue={agenda?.waktuMulai || ""}
          />
        </div>
      </div>
      <div className="field">
        <label className="label" htmlFor="deskripsi">Deskripsi</label>
        <div className="control">
          <textarea
            name="deskripsi"
            rows={4}
            className="textarea"
            placeholder={loading ? "Memuat deskripsi agenda.." : "Deskripsi agenda"}
            defaultValue={agenda?.deskripsi || ""}
          ></textarea>
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-sm mt-2 mb-3">{error}</p>
      )}

      <div className="field is-grouped">
        <div className="control">
          <button
            className={`button is-link ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            disabled={loading} // ⬅️ disable tombol
          >
            {loading ? "Mengirim..." : "Submit"} {/* ⬅️ ubah teks */}
          </button>
        </div>
        <div className="control">
          <button
            className="button is-link is-light"
            onClick={handleCancel}
            disabled={loading} // ⬅️ disable cancel saat loading
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}