import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, password, rol } = body;

    if (!nombre || !email || !password) {
      return NextResponse.json(
        { error: "Faltan datos" },
        { status: 400 }
      );
    }

    const rolFinal = rol === "ADMIN" ? "ADMIN" : "CLIENTE";

    const existente = await prisma.user.findUnique({
      where: { email },
    });

    if (existente) {
      return NextResponse.json(
        { error: "El email ya está registrado" },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuevo = await prisma.user.create({
      data: {
        nombre,
        email,
        passwordHash,
        rol: rolFinal,
        activo: true,
      },
    });

    return NextResponse.json(
      {
        id: nuevo.id,
        nombre: nuevo.nombre,
        email: nuevo.email,
        rol: nuevo.rol,
      },
      { status: 201 }
    );
  } catch (error) {
  console.error("Error en POST /api/usuarios", error);

  return NextResponse.json(
    { error: (error as Error).message },
    { status: 500 }
  );
  }

}
