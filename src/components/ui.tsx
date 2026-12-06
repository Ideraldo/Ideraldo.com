"use client";

import { useEffect, useState } from "react";
import { Lua, Sol } from "./icons";

type RotulosTema = { usarClaro: string; usarEscuro: string; claro: string; escuro: string };

export function ThemeToggle({ rotulos }: { rotulos: RotulosTema }) {
  const [tema, setTema] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTema(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const trocar = () => {
    const novo = tema === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = novo;
    try { localStorage.setItem("theme", novo); } catch {}
    setTema(novo);
  };

  return (
    // O ícone mostra o tema para onde o botão leva, igual ao rótulo lido em voz alta.
    <button
      className="theme-toggle"
      onClick={trocar}
      aria-label={tema === "dark" ? rotulos.usarClaro : rotulos.usarEscuro}
      title={tema === "dark" ? rotulos.claro : rotulos.escuro}
    >
      {tema === "dark" ? <Sol /> : <Lua />}
    </button>
  );
}

type RotulosEmail = { email: string; copiar: string; copiado: string };

export function CopyEmail({ email, rotulos }: { email: string; rotulos: RotulosEmail }) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      const el = document.getElementById("email-text");
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      }
    }
  };

  return (
    <div className="contact-row">
      <span className="contact-label">{rotulos.email}</span>
      <span id="email-text" className="contact-value select-all">{email}</span>
      <button className="btn btn-small" onClick={copiar}>{copiado ? rotulos.copiado : rotulos.copiar}</button>
    </div>
  );
}

// No iPhone, o Safari só entrega a inclinação do aparelho depois de um toque de permissão.
// O botão só aparece quando nenhuma leitura chega sem o toque; no Android não aparece.
type PedirPermissao = { requestPermission?: () => Promise<"granted" | "denied"> };

export function LiberarMovimento({ rotulo }: { rotulo: string }) {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const D = (window as unknown as { DeviceOrientationEvent?: PedirPermissao }).DeviceOrientationEvent;
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dado = false;
    try { dado = sessionStorage.getItem("movimento") === "1"; } catch {}
    if (!toque || reduz || typeof D?.requestPermission !== "function") return;
    if (dado) { D.requestPermission().catch(() => {}); return; }
    // Onde o sensor já manda leituras sem pedir (Android), o botão não aparece.
    let chegou = false;
    const ouvir = (e: DeviceOrientationEvent) => { if (e.gamma != null) chegou = true; };
    window.addEventListener("deviceorientation", ouvir);
    const tempo = window.setTimeout(() => { if (!chegou) setMostrar(true); }, 1200);
    return () => { window.clearTimeout(tempo); window.removeEventListener("deviceorientation", ouvir); };
  }, []);

  if (!mostrar) return null;
  const liberar = async () => {
    const D = (window as unknown as { DeviceOrientationEvent?: PedirPermissao }).DeviceOrientationEvent;
    try {
      const r = await D?.requestPermission?.();
      if (r === "granted") { try { sessionStorage.setItem("movimento", "1"); } catch {} }
    } catch {}
    setMostrar(false);
  };
  return (
    <button type="button" className="movimento" onClick={liberar}>
      {rotulo}
    </button>
  );
}
