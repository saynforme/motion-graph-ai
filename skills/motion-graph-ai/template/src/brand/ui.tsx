import React from "react";
import { Img, staticFile } from "remotion";
import { BRAND, ILLU } from "./theme";

/** Renders text where *words* in asterisks get the highlight colour. */
export const Highlighted: React.FC<{ text: string; color: string }> = ({ text, color }) => (
  <>
    {text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
      part.startsWith("*") && part.endsWith("*") ? <span key={i} style={{ color }}>{part.slice(1, -1)}</span> : <span key={i}>{part}</span>,
    )}
  </>
);

/** Logo: set HAS_LOGO = true after putting your logo at public/brand/logo.png; otherwise a text wordmark is shown. */
export const HAS_LOGO = false;
export const Logo: React.FC<{ width?: number }> = ({ width = 220 }) =>
  HAS_LOGO ? (
    <Img src={staticFile("brand/logo.png")} style={{ width, height: "auto", display: "block" }} />
  ) : (
    <div style={{ fontSize: width * 0.16, fontWeight: 900, color: ILLU.paper, letterSpacing: 1 }}>{BRAND.handle}</div>
  );
