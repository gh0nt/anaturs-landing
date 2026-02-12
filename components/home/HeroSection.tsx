"use client";
import ImageTrail from "../ImageTrail";
import { MapPin, Calendar, Users, Search } from "lucide-react";

export default function HeroSection() {
  const bgTrailImages: string[] = [
    "/assets/bg-images/amazon-colombia.jpg",
    "/assets/bg-images/colombia.jpg",
    "/assets/bg-images/mexico.jpg",
    "/assets/bg-images/puntacana.jpg",
    "/assets/bg-images/turkey.jpg",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-12 overflow-hidden bg-white">
      {/* ImageTrail Background Animation */}
      <div className="absolute inset-0 z-0 opacity-30">
        <ImageTrail items={bgTrailImages} variant={3} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full pointer-events-none">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 py-2 px-4 bg-yellow-100 rounded-full">
            <span className="text-yellow-500 text-sm">⭐</span>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
              LA MEJOR AGENCIA DEL AÑO
            </span>
          </div>

          {/* Title */}
          <div className="space-y-2 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-900 block">Descubre tu próxima</span>
              <span className="text-pink-500 relative inline-block">
                aventura inolvidable
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="12"
                  viewBox="0 0 400 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 10C100 5 300 5 398 10"
                    stroke="#FCD34D"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl">
            Experiencias únicas y acompañamiento personalizado para que solo te
            preocupes por disfrutar. El mundo te espera.
          </p>

          {/* Search Form */}
          <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-gray-100 p-4 md:p-6 pointer-events-auto">
            <div className="flex flex-col md:flex-row items-center gap-4">
              {/* Destination */}
              <div className="flex items-center gap-3 flex-1 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer w-full">
                <MapPin className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    DESTINO
                  </p>
                  <p className="text-sm font-medium text-gray-400">
                    ¿A dónde quieres ir?
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center gap-3 flex-1 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer w-full">
                <Calendar className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    FECHAS
                  </p>
                  <p className="text-sm font-medium text-gray-400">
                    Agregar fechas
                  </p>
                </div>
              </div>

              {/* Tour Type */}
              <div className="flex items-center gap-3 flex-1 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer w-full">
                <Users className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    TIPO DE TOUR
                  </p>
                  <p className="text-sm font-medium text-gray-400">
                    Cualquier tipo
                  </p>
                </div>
              </div>

              {/* Search Button */}
              <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all flex-shrink-0 pointer-events-auto">
                <Search className="w-5 h-5" />
                Buscar
              </button>
            </div>
          </div>

          {/* Image Collage - Below search form */}
          <div className="w-full max-w-5xl mt-8 pointer-events-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Large Image - Left side */}
              <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-xl transform hover:scale-[1.01] transition-transform duration-300">
                <img
                  src="/assets/hero-mountain.jpg"
                  alt="Mountain adventure"
                  className="w-full h-[400px] object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80";
                  }}
                />
              </div>

              {/* Right side - Two stacked images */}
              <div className="grid grid-rows-2 gap-4">
                {/* Couple Image */}
                <div className="rounded-3xl overflow-hidden shadow-xl transform hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/assets/hero-couple.jpg"
                    alt="Couple enjoying vacation"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80";
                    }}
                  />
                </div>

                {/* Bottom Image/Card */}
                <div className="rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-50 to-blue-100 transform hover:scale-[1.01] transition-transform duration-300 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <p className="text-3xl font-bold text-gray-800">+500</p>
                      <p className="text-xs text-gray-600 mt-1">Destinos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
