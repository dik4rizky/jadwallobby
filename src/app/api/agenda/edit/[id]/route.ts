import { db } from "@/src/db/conn";
import { NextRequest, NextResponse } from "next/server";
import { agenda } from "@/src/db/schema";
import { asc, between, eq } from "drizzle-orm";
// import between

export async function GET(_req: NextRequest, ctx: RouteContext<'/api/agenda/edit/[id]'>) {
  try {
    // const id = params.id;
    const { id } = await ctx.params
    const idAgenda = Number( id );
    console.log("idAgenda: ", idAgenda)
    
    if (isNaN(idAgenda)) return NextResponse.json({
      status: 400,
      message: "ID Agenda tidak valid",
    }, { status: 400 });

    const res = await db.select()
      .from(agenda)
      .where(eq(agenda.idAgenda, idAgenda))
      .limit(1);
    console.log("Tes: " , res);
    return NextResponse.json(
      {
        status: 200,
        message: "Agenda berhasil didapat",
        agenda: res[0]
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

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    let { idAgenda, nama, waktuMulai, deskripsi } = body;

    if (!idAgenda || !nama || !waktuMulai) {
      return NextResponse.json(
        {
          status: 400,
          message: "Nama dan waktu agenda wajib diisi",
        },
        { status: 400 }
      );
    }

    idAgenda = Number(idAgenda);
    if (isNaN(idAgenda)) return NextResponse.json({
      status: 400,
      message: "ID Agenda tidak valid",
    }, { status: 400 });

    const result = await db.update(agenda)
      .set({
        nama,
        waktuMulai: waktuMulai,
        deskripsi
      })
      .where(eq(agenda.idAgenda, idAgenda));

    return NextResponse.json(
      {
        status: 200,
        message: "Agenda berhasil diperbarui",
        result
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

export async function DELETE(_req: NextRequest, ctx: RouteContext<'/api/agenda/edit/[id]'>) {
  try {
  const { id } = await ctx.params
    const idAgenda = Number( id );
    console.log("idAgenda: ", idAgenda)
    
    if (isNaN(idAgenda)) return NextResponse.json({
      status: 400,
      message: "ID Agenda tidak valid",
    }, { status: 400 });

    const res = await db.delete(agenda)
    .where(eq(agenda.idAgenda, idAgenda));
    
    return NextResponse.json(
      {
        status: 200,
        message: "Agenda berhasil dihapus",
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