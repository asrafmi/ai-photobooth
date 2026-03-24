import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AI_STYLES } from "@/lib/styles";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FEFCF9]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 py-24 sm:py-32 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            Ubah Fotomu Jadi
            <br />
            <span className="bg-linear-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              Karya Seni AI
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Foto langsung dari kamera, pilih style — Ghibli, Disney, Anime, dan
            lainnya. Hasil instan, bisa langsung download dan share!
          </p>
          <div className="mt-10">
            <Link href="/studio">
              <Button size="lg" className="rounded-full px-10 text-lg h-14">
                Mulai Foto
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Style Preview */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          10+ Art Style Tersedia
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {AI_STYLES.map((style) => (
            <div
              key={style.id}
              className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-2">{style.emoji}</div>
              <div className="font-medium text-sm">{style.name}</div>
              <div className="text-xs text-gray-500 mt-1">
                {style.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Kenapa AI Photobooth?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Instan",
                desc: "Foto, pilih style, download. Semudah 1-2-3.",
              },
              {
                title: "AI Powered",
                desc: "Powered by Google Gemini untuk hasil yang berkualitas tinggi.",
              },
              {
                title: "Gratis",
                desc: "Langsung pakai tanpa perlu daftar atau bayar.",
              },
            ].map((f) => (
              <div key={f.title} className="text-center">
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400">
        AI Photobooth &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
