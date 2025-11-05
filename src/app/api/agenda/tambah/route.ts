import { db } from "@/src/db/conn";
import { NextRequest, NextResponse } from "next/server";
import { agenda } from "@/src/db/schema";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nama, waktu, deskripsi } = body;

    if ( !nama || !waktu ) {
      return NextResponse.json(
        {
          status: 400,
          message: "Nama dagenda dan waktu wajib diisi",
        },
        { status: 400 }
      );
    }

    // Insert ke tabel agenda
    const insertResult = await db.insert(agenda).values({
      nama, 
      waktuMulai: waktu,
      deskripsi
    });

    return NextResponse.json(
      {
        status: 200,
        message: "Agenda berhasil ditambahkan",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error:", error);

    return NextResponse.json(
      {
        status: 500,
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
