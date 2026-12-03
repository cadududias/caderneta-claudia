"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RegistrarSW() {
  const caminho = usePathname();
  const parametros = useSearchParams();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const worker = navigator.serviceWorker;
    worker.register("/sw.js").catch((erro) => {
      console.warn("Falha ao registrar o service worker", erro);
    });
  }, []);

  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !("serviceWorker" in navigator) ||
      caminho !== "/dashboard"
    ) return;

    const pagina = new URL(window.location.href);
    pagina.hash = "";
    const controle = new AbortController();

    async function guardarPagina() {
      await navigator.serviceWorker.ready;
      if (controle.signal.aborted) return;

      const resposta = await fetch(pagina, {
        cache: "no-store",
        redirect: "manual",
        signal: controle.signal,
      });
      if (!resposta.ok || resposta.redirected || controle.signal.aborted) return;

      const cache = await caches.open("paginas");
      if (!controle.signal.aborted) await cache.put(pagina, resposta);
    }

    guardarPagina().catch((erro) => {
      if (!controle.signal.aborted && navigator.onLine) {
        console.warn("Falha ao guardar a página no cache", erro);
      }
    });

    return () => controle.abort();
  }, [caminho, parametros]);

  return null;
}
