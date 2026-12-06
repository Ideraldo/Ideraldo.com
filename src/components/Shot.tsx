"use client";

import { useEffect, useRef, useState } from "react";
import { Pausar, Tocar } from "./icons";

type Props = { nome: string; link?: string; img?: string; video?: string };

// Preview de um projeto. O quadro inteiro é o link do projeto (quando existe), então o hover
// promete um clique que de fato acontece. O vídeo só toca enquanto está visível e nunca com
// "reduzir movimento" (aí fica o poster, e o botão deixa tocar se a pessoa quiser).
export default function Shot({ nome, link, img, video }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausadoRef = useRef(false);
  const visivelRef = useRef(false);
  const [pausado, setPausado] = useState(false);

  const sincronizar = () => {
    const v = ref.current;
    if (!v) return;
    if (visivelRef.current && !pausadoRef.current) v.play().catch(() => {});
    else v.pause();
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausadoRef.current = true;
      setPausado(true);
    }
    const io = new IntersectionObserver(([e]) => {
      visivelRef.current = e.isIntersecting;
      sincronizar();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const alternar = () => {
    pausadoRef.current = !pausadoRef.current;
    setPausado(pausadoRef.current);
    sincronizar();
  };

  const midia = video ? (
    <video ref={ref} src={video} poster={img} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
  ) : img ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img} alt="" loading="lazy" width={800} height={500} />
  ) : null;
  if (!midia) return null;

  const rotulo = video ? `Demonstração do ${nome}` : `Tela do ${nome}`;

  return (
    <figure className="shot-wrap">
      {link ? (
        <a className="shot" href={link} target="_blank" rel="noopener" aria-label={`${rotulo}. Abrir ${nome}`}>
          {midia}
        </a>
      ) : (
        <div className="shot" role="img" aria-label={rotulo}>{midia}</div>
      )}
      {video && (
        <button type="button" className="shot-pause" onClick={alternar} aria-label={pausado ? "Tocar demonstração" : "Pausar demonstração"}>
          {pausado ? <Tocar /> : <Pausar />}
        </button>
      )}
    </figure>
  );
}
