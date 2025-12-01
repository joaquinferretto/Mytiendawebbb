import { prisma } from "@/lib/prisma";

export default async function Home() {
  const productos = await prisma.producto.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Tienda de ropa 👕</h1>

        {productos.length === 0 && (
          <p className="text-slate-600">
            Todavía no hay productos cargados en la base de datos.
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {productos.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-white shadow overflow-hidden flex flex-col"
            >
              {p.imagenUrl && (
                <img
                  src={p.imagenUrl}
                  alt={p.nombre}
                  className="h-48 w-full object-cover"
                />
              )}

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{p.nombre}</h2>
                  {/* categoría solo como detalle pequeño */}
                  <p className="text-sm text-slate-500 mt-1">
                    {p.categoria}
                    {p.subcategoria ? ` · ${p.subcategoria}` : ""}
                  </p>
                </div>

                <p className="mt-4 text-lg font-bold text-emerald-600">
                  ${p.precio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
