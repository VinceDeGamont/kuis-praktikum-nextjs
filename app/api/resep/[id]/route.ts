import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const resep = await prisma.resep.findUnique({
      where: { id: id },
    });

    if (!resep) {
      return NextResponse.json(
        { message: "Resep tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(resep, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengambil data resep" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    await prisma.resep.delete({
      where: { id: id },
    });

    return NextResponse.json(
      { message: "Resep berhasil dihapus" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error di DELETE /api/resep/[id]:", error);
    return NextResponse.json(
      { message: "Gagal menghapus resep" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();
    const { nama, bahan } = body;

    if (!nama || !bahan) {
      return NextResponse.json(
        { message: "Nama dan bahan resep wajib diisi" },
        { status: 400 }
      );
    }

    const resepUpdate = await prisma.resep.update({
      where: { id: id },
      data: {
        nama: nama,
        bahan: bahan,
      },
    });

    return NextResponse.json(resepUpdate, { status: 200 });
  } catch (error) {
    console.error("Error di PUT /api/resep/[id]:", error);
    return NextResponse.json(
      { message: "Gagal mengupdate resep" },
      { status: 500 }
    );
  }
}