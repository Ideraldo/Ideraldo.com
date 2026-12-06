"use client";

import { useEffect, useState } from "react";
import { Lua, Sol } from "./icons";

export function ThemeToggle() {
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
      aria-label={tema === "dark" ? "Usar tema claro" : "Usar tema escuro"}
      title={tema === "dark" ? "Tema claro" : "Tema escuro"}
    >
      {tema === "dark" ? <Sol /> : <Lua />}
    </button>
  );
}

export function CopyEmail({ email }: { email: string }) {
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
      <span className="contact-label">E-mail</span>
      <span id="email-text" className="contact-value select-all">{email}</span>
      <button className="btn btn-small" onClick={copiar}>{copiado ? "Copiado" : "Copiar"}</button>
    </div>
  );
}
