"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@tienda.com");
  const [password, setPassword] = useState("123456");
  const [mensaje, setMensaje] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMensaje(null);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMensaje(data.error || "Error al iniciar sesión");
      return;
    }

    setMensaje(`Bienvenido ${data.nombre} (${data.rol})`);
    // acá después podemos guardar el usuario en estado global/localStorage, etc.
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white shadow rounded-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Iniciar sesión</h1>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            className="w-full border rounded px-3 py-2 text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Contraseña</label>
          <input
            type="password"
            className="w-full border rounded px-3 py-2 text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {mensaje && (
          <p className="text-sm text-center text-red-600">{mensaje}</p>
        )}

        <button
          type="submit"
          className="w-full py-2 rounded bg-slate-900 text-white text-sm font-semibold"
        >
          Entrar
        </button>
      </form>
    </main>
  );
}
