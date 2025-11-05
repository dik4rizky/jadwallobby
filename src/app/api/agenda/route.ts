import { db } from "@/src/db/conn";
import { NextRequest, NextResponse } from "next/server";
import { agenda } from "@/src/db/schema";
import { asc, between } from "drizzle-orm";
// import between

export async function GET(req: NextRequest) {
  try {
    let agendaDate = req.nextUrl.searchParams.get("date") || "";

    if (agendaDate === null || agendaDate === "" || agendaDate === "null") {
      const [day, month, year] = new Date().toLocaleDateString('id-ID').split('/');
      agendaDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }
    
    console.log(typeof agendaDate)
    const agendaList = await db.select()
      .from(agenda).where(between(agenda.waktuMulai, `${agendaDate}T00:00:00.000Z`, `${agendaDate}T23:59:59.999Z`))
      .orderBy(asc(agenda.waktuMulai));
    console.log("hasil: ", agendaList);
    return NextResponse.json(
      {
        status: 200,
        message: "Agenda berhasil ditambahkan",
        agenda: agendaList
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
