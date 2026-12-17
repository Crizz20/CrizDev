"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [isPending, startTransition] = useTransition();

  // Detectar idioma actual (si la URL no tiene segmento, asumimos 'es')
  const parts = pathname.split("/").filter(Boolean);
  const currentLocale = parts[0] === "en" ? "en" : "es";

  // Construir nueva ruta
  const switchLocale = () => {
    const newLocale = currentLocale === "es" ? "en" : "es";

    // Si la ruta actual NO contiene segmento de locale (por ejemplo '/'), la dejamos después del nuevo locale
    let rest = "";
    if (parts.length > 1) {
      rest = "/" + parts.slice(1).join("/");
    }

    const newPath = `/${newLocale}${rest}`;

    startTransition(() => {
      // Push a la nueva ruta (Next.js recargará el layout y las traducciones)
      router.push(newPath);
    });
  };

  return (
    <button
      onClick={switchLocale}
      disabled={isPending}
      className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:opacity-60"
    >
      {isPending ? "…" : currentLocale === "es" ? "EN" : "ES"}
    </button>
  );
}
