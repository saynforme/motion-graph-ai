import { ILLU } from "../brand/theme";
import type { TypeListProps } from "../formats/TypeList";

// Example for a non-gaming niche. Copy this file per video; the composition id is the key in content/index.ts.
export const EXAMPLE_TIPE: TypeListProps = {
  hook: { text: "Pelanggan kopi cuma ada *4 tipe.*", then: "Dan semuanya *unik.*", vo: "Pelanggan coffee shop itu cuma ada empat tipe.", thenVo: "Dan semuanya unik.", title: ["UNIK"] },
  types: [
    { name: ["SI", "LAPTOP"], text: "1. Si *laptop.*", then: "Pesen satu kopi, duduk *enam jam.*", vo: "Satu. Si laptop. Pesen satu kopi, duduk enam jam.", thenVo: "duduk enam jam", gag: "sleep", punch: ["6 JAM."], cardBg: ILLU.warm, cardFg: ILLU.ink, punchBg: ILLU.ink, punchFg: ILLU.warm },
    { name: ["SI", "CUSTOM"], text: "2. Si *custom.*", then: "Pesanannya lebih panjang dari *menu.*", vo: "Dua. Si custom. Pesanannya lebih panjang dari menunya.", thenVo: "lebih panjang dari menunya", gag: "spin", punch: ["RIBET."], cardBg: ILLU.paper, cardFg: ILLU.ink, punchBg: ILLU.primary, punchFg: ILLU.paper },
    { name: ["SI", "FOTO"], text: "3. Si *foto.*", then: "Kopinya dingin sebelum *diminum.*", vo: "Tiga. Si foto. Kopinya keburu dingin sebelum diminum.", thenVo: "keburu dingin sebelum diminum", gag: "shades", punch: ["DINGIN."], cardBg: ILLU.primary, cardFg: ILLU.paper, punchBg: ILLU.paper, punchFg: ILLU.primary },
    { name: ["SI", "LANGGANAN"], text: "4. Si *langganan.*", then: "Barista hafal pesanannya *duluan.*", vo: "Empat. Si langganan. Baristanya udah hafal pesanannya duluan.", thenVo: "udah hafal pesanannya duluan", gag: "crown", punch: ["VIP."], cardBg: ILLU.ink, cardFg: ILLU.paper, punchBg: ILLU.light, punchFg: ILLU.ink },
  ],
  cta: { headline: "Lu tipe nomor *berapa?*", button: "Komen di bawah", vo: "Lu tipe nomor berapa? Komen di bawah." },
};
