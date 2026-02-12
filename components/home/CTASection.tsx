export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[3rem] bg-[#102c3f] py-16 px-10 text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80&auto=format&fit=crop')] bg-cover bg-center"
        ></div>
        <div className="absolute inset-0 bg-[#0f2535]/80"></div>
        <div className="absolute inset-0">
          <div className="absolute -left-24 -top-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -right-20 bottom-0 w-64 h-64 bg-[#1f4358]/70 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 px-4">
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-white tracking-tight mb-4">
            ¿Listo para tu próxima aventura?
          </h2>
          <p className="text-base md:text-lg text-white/80 mb-9 max-w-xl mx-auto">
            Habla con uno de nuestros asesores expertos hoy mismo y empecemos a
            planificar el viaje de tus sueños.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="inline-flex items-center gap-2 bg-[#ff2d6c] text-white px-8 py-4 rounded-full text-base font-semibold shadow-[0_15px_35px_-15px_rgba(255,45,108,0.75)] transition-transform hover:-translate-y-0.5">
              <span className="material-symbols-outlined">chat</span>
              ¡Contáctanos!
            </button>
            <button className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-4 rounded-full text-base font-semibold bg-white/10 hover:bg-white/15 transition-all">
              Solicita tu Presupuesto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
