import { AIStyle } from "@/types";

export const AI_STYLES: AIStyle[] = [
  {
    id: "ghibli",
    name: "Studio Ghibli",
    emoji: "\u{1F338}",
    description: "Nuansa magis ala Spirited Away & Totoro",
    prompt:
      "Transform this photo into Studio Ghibli animation style art. Use soft watercolor-like colors, hand-drawn aesthetic with gentle outlines, dreamy atmosphere, and the characteristic Miyazaki art style. Keep the person's facial features and identity recognizable.",
    isPremium: false,
  },
  {
    id: "disney-classic",
    name: "Disney Klasik",
    emoji: "\u{1F3F0}",
    description: "Gaya animasi Disney era 90an",
    prompt:
      "Transform this photo into classic Disney animation style from the 1990s golden era. Use bold clean outlines, vibrant saturated colors, expressive eyes, and fairy-tale aesthetic. Keep facial proportions recognizable while applying the Disney character style.",
    isPremium: false,
  },
  {
    id: "pixar",
    name: "Pixar 3D",
    emoji: "\u{1F916}",
    description: "Render 3D ala Toy Story & Up",
    prompt:
      "Transform this photo into Pixar 3D animation style. Apply smooth 3D rendered look with characteristic Pixar lighting (soft ambient + rim light), slightly exaggerated but lovable proportions, and the polished CGI aesthetic from movies like Up, Coco, or Soul.",
    isPremium: false,
  },
  {
    id: "anime",
    name: "Anime",
    emoji: "\u{26E9}\u{FE0F}",
    description: "Gaya anime Jepang modern",
    prompt:
      "Transform this photo into modern Japanese anime style illustration. Use sharp clean outlines, large expressive eyes, vibrant colors, cel-shading technique, and dynamic anime aesthetic. Keep the person identifiable while applying full anime character style.",
    isPremium: false,
  },
  {
    id: "watercolor",
    name: "Watercolor",
    emoji: "\u{1F3A8}",
    description: "Lukisan cat air yang dreamy",
    prompt:
      "Transform this photo into a soft watercolor painting. Use delicate brush strokes, bleeding colors, soft edges, pastel tones, and the characteristic transparent layering of watercolor medium. Create an artistic, romantic, and painterly atmosphere.",
    isPremium: false,
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    emoji: "\u{1F306}",
    description: "Neon futuristik ala Blade Runner",
    prompt:
      "Transform this photo into cyberpunk digital art style. Apply neon lighting (purple, cyan, pink), futuristic urban atmosphere, high contrast shadows, holographic elements, and the gritty yet vibrant aesthetic of cyberpunk genre.",
    isPremium: true,
  },
  {
    id: "sketch",
    name: "Pencil Sketch",
    emoji: "\u{1F58D}\u{FE0F}",
    description: "Sketsa pensil artistik",
    prompt:
      "Transform this photo into a detailed pencil sketch artwork. Use realistic pencil stroke textures, hatching and cross-hatching for shading, varying line weights, and the authentic feel of hand-drawn graphite sketch on white paper.",
    isPremium: false,
  },
  {
    id: "pixel-art",
    name: "Pixel Art",
    emoji: "\u{1F3AE}",
    description: "Retro pixel art style",
    prompt:
      "Transform this photo into pixel art style with visible pixel grid, limited color palette (16-32 colors), retro 32-bit aesthetic reminiscent of SNES/Sega era games. Keep the subject recognizable in pixelated form.",
    isPremium: true,
  },
  {
    id: "kpop",
    name: "K-Pop Idol",
    emoji: "\u{1F31F}",
    description: "Glowy aesthetic ala idol Korea",
    prompt:
      "Transform this photo into K-pop idol digital portrait style. Apply glass skin effect, soft glowing highlights, clean beauty aesthetic, pastel or jewel-tone color grading, and the polished high-fashion look typical of K-pop promotional photos.",
    isPremium: true,
  },
  {
    id: "oil-painting",
    name: "Oil Painting",
    emoji: "\u{1F5BC}\u{FE0F}",
    description: "Lukisan minyak klasik",
    prompt:
      "Transform this photo into a classic oil painting. Use rich deep colors with visible brush strokes, impasto technique for highlights, old master portrait style with dramatic chiaroscuro lighting, and the warm golden tones characteristic of Renaissance or Baroque era portraits.",
    isPremium: true,
  },
];

export const LOADING_MESSAGES: Record<string, string[]> = {
  ghibli: [
    "Miyazaki-san sedang melukis...",
    "Menambahkan sentuhan magis...",
    "Hampir jadi! Menyelesaikan detail...",
  ],
  "disney-classic": [
    "Bibbidi-bobbidi-boo!",
    "Menghidupkan karakter Disney...",
    "Sentuhan akhir dari Castle...",
  ],
  pixar: [
    "Rendering 3D dimulai...",
    "Menambahkan cahaya Pixar...",
    "Hampir selesai! Polish akhir...",
  ],
  anime: [
    "Menggambar garis anime...",
    "Menambahkan warna cel-shading...",
    "Detail mata ekspresif...",
  ],
  watercolor: [
    "Mencampur cat air...",
    "Menambahkan sapuan kuas...",
    "Finishing sentuhan artistik...",
  ],
  cyberpunk: [
    "Menyalakan lampu neon...",
    "Menambahkan efek hologram...",
    "Futuristik hampir siap...",
  ],
  sketch: [
    "Mengasah pensil...",
    "Membuat arsiran halus...",
    "Detail akhir sketsa...",
  ],
  "pixel-art": [
    "Menyusun pixel satu per satu...",
    "Memilih palet warna retro...",
    "Pixel art hampir jadi...",
  ],
  kpop: [
    "Applying glass skin effect...",
    "Menambahkan glow idol...",
    "Visual K-Pop hampir siap...",
  ],
  "oil-painting": [
    "Mencampur cat minyak...",
    "Sapuan kuas impasto...",
    "Karya seni hampir selesai...",
  ],
};
