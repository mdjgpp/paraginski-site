import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { C, CRM, SITE, sans, serif } from "../brand";

// Reel vertical 1080x1920, 30 fps, 20 s.
// Tema: Farmácia Popular (mesmo conteúdo da página paraginski.com.br/conteudos/farmacia-popular).
// Sem áudio: a música é escolhida no próprio Instagram.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Rings: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.08;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          right: -560,
          top: -440,
          width: 1200,
          height: 1200,
          transform: `rotate(${rot}deg)`,
        }}
      >
        {[0, 90, 180, 270].map((inset, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset,
              borderRadius: "50%",
              border: "2px solid rgba(127,200,214,.13)",
              borderTopColor: i === 1 ? "rgba(127,200,214,.35)" : undefined,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  const out = interpolate(frame, [55, 72], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: out }}>
      <Img
        src={staticFile("logo-horizontal-branca.png")}
        style={{ width: 700, opacity: s, transform: `translateY(${(1 - s) * 40}px) scale(${0.94 + s * 0.06})` }}
      />
      <div
        style={{
          marginTop: 30,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 30,
          letterSpacing: 8,
          color: C.soft,
          opacity: interpolate(frame, [15, 35], [0, 1], clamp),
        }}
      >
        {CRM}
      </div>
    </AbsoluteFill>
  );
};

const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 15], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 96, top: 110, opacity: o }}>
      <Img src={staticFile("logo-horizontal-branca.png")} style={{ height: 120 }} />
      <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 22, letterSpacing: 5, color: C.soft, marginTop: 14 }}>{CRM}</div>
    </div>
  );
};

const Word: React.FC<{ text: string; delay: number; color?: string }> = ({ text, delay, color = C.cream }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120 } });
  return (
    <span style={{ display: "inline-block", marginRight: 26, color, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 60}px)` }}>
      {text}
    </span>
  );
};

// Cena 1: título + preço caindo até R$ 0,00
const Headline: React.FC = () => {
  const frame = useCurrentFrame();
  const words1 = ["Remédio", "de", "graça"];
  const words2 = ["na", "farmácia", "do", "seu", "bairro"];
  const price = interpolate(frame, [40, 95], [89.9, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const priceTxt = "R$ " + price.toFixed(2).replace(".", ",");
  const lineW = interpolate(frame, [20, 50], [0, 160], { ...clamp, easing: Easing.out(Easing.cubic) });
  const done = frame > 95;
  const pop = interpolate(frame, [95, 102, 110], [1, 1.12, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 470, fontFamily: sans, fontWeight: 700, fontSize: 32, letterSpacing: 9, color: C.accent, opacity: interpolate(frame, [0, 12], [0, 1], clamp) }}>
        FARMÁCIA POPULAR
      </div>
      <div style={{ position: "absolute", left: 96, top: 530, width: 900, fontFamily: serif, fontWeight: 700, fontSize: 108, lineHeight: 1.1 }}>
        {words1.map((w, i) => (
          <Word key={w} text={w} delay={4 + i * 5} color={w === "graça" ? C.accent : C.cream} />
        ))}
        <br />
        {words2.map((w, i) => (
          <Word key={w + i} text={w} delay={20 + i * 4} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 96, top: 930, width: lineW, height: 7, background: C.accent }} />
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 1010,
          padding: "26px 46px",
          borderRadius: 999,
          background: done ? C.accent : C.card,
          color: done ? C.navy : C.cream,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 76,
          transform: `scale(${pop})`,
          transformOrigin: "left center",
          opacity: interpolate(frame, [30, 42], [0, 1], clamp),
        }}
      >
        {priceTxt}
      </div>
      <div style={{ position: "absolute", left: 96, top: 1180, width: 880, fontFamily: sans, fontSize: 40, lineHeight: 1.45, color: C.soft, opacity: interpolate(frame, [100, 118], [0, 1], clamp) }}>
        Desde 2025, todos os remédios do programa são gratuitos. Vale receita do SUS ou particular.
      </div>
    </AbsoluteFill>
  );
};

const Item: React.FC<{ n: number; text: string; delay: number }> = ({ n, text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 110 } });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        background: C.card,
        borderRadius: 60,
        padding: "26px 34px",
        marginBottom: 26,
        opacity: Math.min(1, s * 1.3),
        transform: `translateX(${(1 - s) * -120}px)`,
      }}
    >
      <div style={{ flex: "none", width: 70, height: 70, borderRadius: "50%", background: C.accent, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 700, fontSize: 38 }}>
        {n}
      </div>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 44, color: C.cream }}>{text}</div>
    </div>
  );
};

// Cena 2: o que levar
const WhatToBring: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 470, fontFamily: sans, fontWeight: 700, fontSize: 32, letterSpacing: 9, color: C.accent, opacity: interpolate(frame, [0, 12], [0, 1], clamp) }}>
        O QUE LEVAR
      </div>
      <div style={{ position: "absolute", left: 96, top: 530, width: 900, fontFamily: serif, fontWeight: 700, fontSize: 100, lineHeight: 1.1, color: C.cream }}>
        <Word text="Só" delay={2} />
        <Word text="duas" delay={7} />
        <Word text="coisas" delay={12} />
      </div>
      <div style={{ position: "absolute", left: 96, top: 760, width: 888 }}>
        <Item n={1} text="Receita dentro da validade" delay={25} />
        <Item n={2} text="Documento com foto e CPF" delay={45} />
      </div>
      <div style={{ position: "absolute", left: 96, top: 1110, width: 880, fontFamily: sans, fontSize: 40, lineHeight: 1.45, color: C.soft, opacity: interpolate(frame, [75, 95], [0, 1], clamp) }}>
        Procure a farmácia com o selo <b style={{ color: C.cream }}>"Aqui tem Farmácia Popular"</b>.
      </div>
    </AbsoluteFill>
  );
};

const Chip: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 160 } });
  return (
    <div style={{ display: "inline-block", margin: "0 18px 22px 0", padding: "18px 34px", borderRadius: 999, border: `2px solid ${C.accent}`, color: C.cream, fontFamily: sans, fontWeight: 600, fontSize: 40, transform: `scale(${s})`, opacity: Math.min(1, s * 1.5) }}>
      {text}
    </div>
  );
};

// Cena 3: doenças cobertas + chamada para o site
const Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chips = ["Pressão alta", "Diabetes", "Colesterol", "Asma", "Rinite", "Osteoporose", "e mais"];
  const cta = spring({ frame: frame - 75, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 470, fontFamily: sans, fontWeight: 700, fontSize: 32, letterSpacing: 9, color: C.accent }}>QUEM TEM</div>
      <div style={{ position: "absolute", left: 96, top: 540, width: 900 }}>
        {chips.map((c, i) => (
          <Chip key={c} text={c} delay={4 + i * 6} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 96, top: 1050, width: 888, opacity: cta, transform: `translateY(${(1 - cta) * 40}px)` }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 78, lineHeight: 1.15, color: C.cream }}>
          Guia completo,
          <br />
          com fonte, no site
        </div>
        <div style={{ marginTop: 50, height: 130, borderRadius: 65, background: C.cream, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 700, fontSize: 52 }}>
          {SITE}
        </div>
        <div style={{ marginTop: 34, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 7, color: C.soft }}>LINK NA BIO</div>
      </div>
    </AbsoluteFill>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <div style={{ position: "absolute", left: 0, bottom: 0, height: 8, width: `${(frame / durationInFrames) * 100}%`, background: C.accent }} />;
};

export const ReelFarmaciaPopular: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Rings />
      <Sequence durationInFrames={75}>
        <Intro />
      </Sequence>
      <Sequence from={70}>
        <Header />
      </Sequence>
      <Sequence from={75} durationInFrames={190}>
        <Headline />
      </Sequence>
      <Sequence from={265} durationInFrames={150}>
        <WhatToBring />
      </Sequence>
      <Sequence from={415}>
        <Close />
      </Sequence>
      <Progress />
    </AbsoluteFill>
  );
};
