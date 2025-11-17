import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma"; 

export async function GET(request: Request) {
  try {
    const resep = await prisma.resep.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(resep, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengambil data resep" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json(); 
    const { nama, bahan } = body;


    if (!nama || !bahan) {
      return NextResponse.json(
        { message: "Nama dan bahan resep wajib diisi" },
        { status: 400 }
      );
    }

    const resepBaru = await prisma.resep.create({
      data: {
        nama: nama,
        bahan: bahan,
      },
    });

    return NextResponse.json(resepBaru, { status: 201 });
  } catch (error) {
    console.error("Error di POST /api/resep:", error);
    return NextResponse.json(
      { message: "Gagal membuat resep baru" },
      { status: 500 }
    );
  }
}