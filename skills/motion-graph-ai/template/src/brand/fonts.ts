import { continueRender, delayRender } from "remotion";
import lato400 from "@fontsource/lato/files/lato-latin-400-normal.woff2";
import lato700 from "@fontsource/lato/files/lato-latin-700-normal.woff2";
import lato900 from "@fontsource/lato/files/lato-latin-900-normal.woff2";

let loaded = false;

export const loadFont = () => {
  if (loaded || typeof document === "undefined") return;
  loaded = true;
  const handle = delayRender("Loading Lato");
  const faces = [
    new FontFace("Lato", `url(${lato400}) format("woff2")`, { weight: "400" }),
    new FontFace("Lato", `url(${lato700}) format("woff2")`, { weight: "700" }),
    new FontFace("Lato", `url(${lato900}) format("woff2")`, { weight: "900" }),
  ];
  Promise.all(faces.map((f) => f.load()))
    .then((ready) => {
      ready.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
