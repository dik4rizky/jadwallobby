
import { db } from '@/src/db/conn';
import { NextRequest, NextResponse } from 'next/server';
import { ValiError, parse } from 'valibot';
import { asc, desc, eq, sql } from 'drizzle-orm';
import { alias } from 'drizzle-orm/mysql-core';
import { agenda, dosen, hari, jadwal, jamPelajaran, kelas, mataKuliah, ruang } from '@/src/db/schema';

export async function GET(req: NextRequest) {
    try {
        const hariIni = new Date().getDay() /* 0 (Ahad) - 6 (Sabtu) */ + 1;
        const jpMulaiAlias = alias(jamPelajaran, 'jpMulai');
        const jpSelesaiAlias = alias(jamPelajaran, 'jpSelesai');

        let res1 = await db.select({
                id: jadwal.idJadwal,
                kodeKelas: jadwal.kodeKelas,
                kodeRuang: jadwal.kodeRuang,
                mk: mataKuliah.namaMk,
                dosen: dosen.namaDosen,
                jamMulai: jpMulaiAlias.jamMulai,
                jamSelesai: jpSelesaiAlias.jamSelesai,
                keterangan: jadwal.keterangan,
            })
            .from(jadwal)
            .leftJoin( mataKuliah, eq(jadwal.kodeMk, mataKuliah.kodeMk) )
            .leftJoin( dosen, eq(jadwal.kodeDosen, dosen.kodeDosen) )
            // JOIN pertama untuk jam_mulai
            .leftJoin( jpMulaiAlias, eq(jadwal.jpMulai, jpMulaiAlias.kodeJp) ) 
            // JOIN kedua untuk jam_selesai
            .leftJoin( jpSelesaiAlias, eq(jadwal.jpSelesai, jpSelesaiAlias.kodeJp) )
        .where( eq(jadwal.kodeHari, hariIni) )
        .orderBy( asc(jadwal.jpMulai), asc(jadwal.kodeKelas) );
        console.log(res1[0])
        // let res3 = await db.select()
        //     .from(agenda)
        //     .where(sql`DAYOFWEEK(waktu_mulai) = ${hariIni}`) /* DAYOFTHEWEEK() = 1 (Ahad) - 7 (Sabtu) */
        //     .orderBy(asc(agenda.waktuMulai));
        let res2 = await db.select({
                id: agenda.idAgenda,
                nama: agenda.nama,
                deskripsi: agenda.deskripsi
            })
            .from(agenda)
        .where( sql`DATE(${agenda.waktuMulai}) = DATE(NOW())`)
        .orderBy(asc(agenda.waktuMulai));
          
        return NextResponse.json({
            status: 200,
            message: "Data presensi berhasil diambil",
            'Banyak data': (res1.length || 0) + " jadwal & " + (res2.length || 0) + " agenda.",
            jadwal: res1,
            agenda: res2,
        }, { status: 200 });
    
    } catch (error) {
        if (error instanceof ValiError) {
            return NextResponse.json({
                status: 400,
                message: "Error validasi data",
                issues: error.issues.map(issue => ({ 
                    path: issue.path.join('.'), 
                    message: issue.message
                })),
            }, { status: 400 });
        }
        return NextResponse.json({
            status: 500,
            message: "Internal Server Error",
            error: error instanceof Error ? error.message : String(error)
        });
    }
}

// export async function POST(req: NextRequest) {
//     try {
//         // const reqDat = await req.json();
//         const body = await req.json();
//         let insertData = parse(presensiInsertSchema, {
//             ...body,
//             waktu_masuk: new Date()
//         });
//         // console.log(insertData);
//         insertData = {
//             ...insertData,
//             nim: insertData.nim.trim(),
//             nama: insertData.nama.trim().toLowerCase(),
//             ruang: insertData.ruang.trim().toLowerCase(),
//             keterangan: insertData.keterangan?.trim() || ""
//         }
//         // --- cek apakah nama ruang valid ---
//         const ruangExists = await db
//             .select()
//             .from(room) // ganti dengan nama tabel daftar ruang
//             .where(eq( room.nama, insertData.ruang ))
//             .limit(1);

//         if (ruangExists.length === 0) {
//             return NextResponse.json({
//                 status: 400,
//                 message: "Nama ruang tidak valid. Pergi ke alamat presensi ruang yang tersedia.",
//             }, { status: 400 });
//         }
//         const data = await db.insert(room_entry).values(insertData).returning();
        
//         // console.log(insertData)
//         return NextResponse.json({
//             status: 201,
//             message: "Data presensi berhasil disimpan",
//             data: data
//         });
//         // return new Response("Hello, Presensi!");
//     } catch (error) {
//         if (error instanceof ValiError) {
//             return NextResponse.json({
//                 status: 400,
//                 message: "Error validasi data",
//                 issues: error.issues.map(issue => ({ 
//                     path: issue.path.join('.'), 
//                     message: issue.message
//                 })),
//             }, { status: 400 });
//         }
//         return NextResponse.json({
//             status: 500,
//             message: "Internal Server Error",
//             error: error instanceof Error ? error.message : String(error)
//         });
//     }
// } 

// export async function PUT(req: NextRequest) {

// }

// export async function DELETE(req: NextRequest) {

// }