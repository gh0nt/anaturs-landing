import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DotGridOverlay from "@/components/DotGridOverlay";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conoce a Ana & Germán | ANATURS",
  description:
    "Somos más que una agencia; somos artesanos del viaje. Conoce a nuestro equipo de expertos con más de 15 años creando experiencias inolvidables.",
};

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-br from-pink-50 via-white to-emerald-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="relative overflow-hidden z-0">
        <DotGridOverlay
          className="z-0"
          gap={10}
          baseColor="#FDF2F8"
          activeColor="#ed9bb3"
          proximity={150}
          speedTrigger={100}
          shockRadius={250}
          shockStrength={5}
          maxSpeed={5000}
          resistance={750}
          returnDuration={1.5}
        />

        <div className="relative z-10">
          {/* Background Blobs */}
          <div className="blob-bg bg-primary/40 w-96 h-96 top-16 -left-24 rounded-full"></div>
          <div className="blob-bg bg-accent/60 w-[24rem] h-[24rem] bottom-32 -right-20 rounded-full"></div>

          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center relative">
            <div className="absolute inset-x-0 -top-10 -z-10 flex justify-center">
              <div className="h-44 w-[90%] rounded-full bg-primary/10 blur-3xl"></div>
            </div>
            <span className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary font-semibold text-[11px] tracking-[0.4em] uppercase mb-6">
              NUESTRA HISTORIA
            </span>
            <h1 className="font-serif text-[2.75rem] md:text-[3.75rem] leading-tight mb-6 text-slate-900 dark:text-white">
              Nuestra pasión,{" "}
              <span className="italic text-pink-500 relative inline-block">
                tus próximos recuerdos
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Somos más que una agencia; somos artesanos del viaje. Diseñamos
              experiencias a medida con el corazón puesto en cada detalle para
              que solo te preocupes por disfrutar.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="h-1.5 w-32 rounded-full bg-accent"></div>
            </div>
          </section>

          {/* Team Section */}
          <section className="max-w-6xl mx-auto px-6 py-20">
            <div className="grid md:grid-cols-2 gap-16 md:gap-24">
              {/* Ana María */}
              <div className="relative group">
                <div className="relative mb-10">
                  <div className="relative z-10 w-64 h-64 mx-auto overflow-hidden rounded-full border-[6px] border-white/90 dark:border-slate-800 shadow-[0_35px_90px_-60px_rgba(15,23,42,0.65)] transition-transform duration-500 group-hover:scale-105">
                    <Image
                      alt="Ana María - Travel Expert"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-JyIL8c_45k6FP10oHQ0iRjXYWy2OIkw7UBwD0q-BdF5TTDR159tLmbPJ7z3Q3Dvoi6rEmsSnc28s0WQhsO1103ncIyc-iThz0EsZsITL9uABSF6I-BZVQGRKVVtuhh3-86SIJMsmSPBoj_fHgcX981OuB9_lIHP4-FZFN6Epg-0kB3occzPqtJr4pyQhNI4EEZU4SlWUa8l_5TTH3yRbWhsFuXdhO_hV1jNSe4ZOKHYLwQCLnmxPXzpwxafcV3iJ3KRuZ83MPfQ"
                      width={256}
                      height={256}
                    />
                  </div>
                  <div className="absolute top-4 left-1/2 -translate-x-40 w-16 h-16 bg-secondary/80 rounded-full z-0 shadow-lg animate-pulse"></div>
                  <div className="absolute bottom-6 right-1/2 translate-x-32 w-10 h-10 bg-primary/30 rounded-full z-0"></div>
                </div>
                <div className="bg-white/95 dark:bg-slate-900 p-10 rounded-3xl border border-primary/10 shadow-[0_35px_110px_-70px_rgba(15,23,42,0.65)] text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 text-primary/20">
                    <span className="material-symbols-outlined text-6xl">
                      flight_takeoff
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl mb-2 text-slate-900 dark:text-white">
                    Ana María
                  </h3>
                  <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">
                    ESPECIALISTA EN EUROPA &amp; ASIA
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    &quot;Con más de 12 años explorando el mundo, mi misión es
                    encontrar esos rincones secretos que no aparecen en las
                    guías turísticas. Cada detalle cuenta para crear un viaje
                    inolvidable.&quot;
                  </p>
                  <div className="flex justify-center gap-4 text-primary">
                    <span className="material-symbols-outlined">
                      camera_alt
                    </span>
                    <span className="material-symbols-outlined">
                      restaurant
                    </span>
                    <span className="material-symbols-outlined">language</span>
                  </div>
                </div>
              </div>

              {/* Germán */}
              <div className="relative group md:mt-16">
                <div className="relative mb-10">
                  <div className="relative z-10 w-64 h-64 mx-auto overflow-hidden rounded-full border-[6px] border-white/90 dark:border-slate-800 shadow-[0_35px_90px_-60px_rgba(15,23,42,0.65)] transition-transform duration-500 group-hover:scale-105">
                    <Image
                      alt="Germán - Travel Expert"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjEkXCoJanbwJqZwwkVbTigwAeUMjIGU0SLEGS71Uw9jdwCkmQyOWrD7k5Hucmy-9x7rvHbPMobBpsks2eE7Q7T-t6TW3FbnBjw_XxJAk5XEtIt_qbKOCpqiDbaOjygCLkqiNb2t71kG_8N1eWXBW2BLImoI6TsqDiSCnMyUxP0NBOXWD9MqK60-j364xr41LxYyjdQG0GDQ1moKOFJ6PT_sxZiI1TVSIbMdubK5gCuHzBPrZwbxC7-q2GzOzWvSiIHqQqe6BM1aw"
                      width={256}
                      height={256}
                    />
                  </div>
                  <div
                    className="absolute top-8 right-1/2 translate-x-40 w-16 h-16 bg-accent/80 rounded-full z-0 shadow-lg animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-32 w-12 h-12 bg-secondary/40 rounded-full z-0"></div>
                </div>
                <div className="bg-white/95 dark:bg-slate-900 p-10 rounded-3xl border border-accent/20 shadow-[0_35px_110px_-70px_rgba(15,23,42,0.65)] text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 p-4 text-accent/20">
                    <span className="material-symbols-outlined text-6xl">
                      terrain
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl mb-2 text-slate-900 dark:text-white">
                    Germán
                  </h3>
                  <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">
                    EXPERTO EN AMÉRICA &amp; AVENTURA
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    &quot;Amante de la naturaleza y los desafíos. Me especializo
                    en diseñar itinerarios que combinan la comodidad premium con
                    la adrenalina de lo auténtico y lo salvaje.&quot;
                  </p>
                  <div className="flex justify-center gap-4 text-accent">
                    <span className="material-symbols-outlined">
                      directions_bike
                    </span>
                    <span className="material-symbols-outlined">map</span>
                    <span className="material-symbols-outlined">hiking</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { value: "15+", label: "Años de experiencia" },
                { value: "100%", label: "Viajes a medida" },
                { value: "24/7", label: "Asistencia total" },
                { value: "5k+", label: "Viajeros felices" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-primary/15 bg-white/90 dark:bg-slate-900/70 p-8 text-center shadow-[0_25px_70px_-60px_rgba(15,23,42,0.6)]"
                >
                  <div className="text-4xl font-extrabold text-primary mb-2">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold tracking-[0.35em] uppercase text-slate-500 dark:text-slate-300">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="max-w-5xl mx-auto px-6 py-24">
            <div className="relative overflow-hidden rounded-[3rem] bg-[#102c3f] px-8 sm:px-12 py-16 text-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&q=80&auto=format&fit=crop')] bg-cover bg-center"
              ></div>
              <div className="absolute inset-0 bg-[#0d2231]/85"></div>
              <div className="absolute inset-0">
                <div className="absolute -left-24 -top-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -right-20 bottom-0 w-64 h-64 bg-primary/30 rounded-full blur-3xl" />
              </div>
              <div className="relative z-10 px-4">
                <h2 className="font-serif text-3xl md:text-[2.75rem] text-white leading-tight mb-6">
                  ¿Listo para tu próxima aventura?
                </h2>
                <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-10">
                  Agenda una llamada personalizada con nosotros hoy mismo y
                  comienza a trazar el viaje de tus sueños junto a nuestro
                  equipo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="inline-flex items-center justify-center bg-[#ff2d6c] text-white px-9 py-4 rounded-full text-base font-semibold shadow-[0_18px_45px_-25px_rgba(255,45,108,0.85)] transition-transform hover:-translate-y-0.5">
                    Planificar con Ana &amp; Germán
                  </button>
                  <button className="inline-flex items-center justify-center border border-white/40 text-white px-9 py-4 rounded-full text-base font-semibold bg-white/10 hover:bg-white/15 transition-all">
                    Ver Destinos
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
