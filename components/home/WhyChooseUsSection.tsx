interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  bgColor: string;
  iconColor: string;
}

function FeatureCard({
  icon,
  title,
  description,
  bgColor,
  iconColor,
}: FeatureCardProps) {
  return (
    <article className="rounded-3xl bg-white border border-slate-100 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.45)] p-8">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${bgColor}`}
      >
        <span className={`material-symbols-outlined text-2xl ${iconColor}`}>
          {icon}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </article>
  );
}

export default function WhyChooseUsSection() {
  const features = [
    {
      icon: "workspace_premium",
      title: "Experiencia",
      description:
        "Más de 10 años creando rutas únicas y seleccionando los mejores destinos.",
      bgColor: "bg-pink-100",
      iconColor: "text-pink-500",
    },
    {
      icon: "diversity_3",
      title: "Acompañamiento",
      description:
        "Guías locales expertos contigo en cada paso de tu aventura.",
      bgColor: "bg-amber-100",
      iconColor: "text-amber-500",
    },
    {
      icon: "lock",
      title: "Pagos Seguros",
      description: "Plataforma encriptada y garantía de reembolso flexible.",
      bgColor: "bg-rose-100",
      iconColor: "text-rose-500",
    },
    {
      icon: "support_agent",
      title: "Atención 24/7",
      description:
        "Estamos a una llamada de distancia para resolver cualquier duda.",
      bgColor: "bg-indigo-100",
      iconColor: "text-indigo-500",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xl font-bold uppercase tracking-[0.4em] text-pink-500">
              ¿Por qué nosotros?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Viaja con total tranquilidad
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-500 max-w-sm">
            Nos encargamos de todos los detalles para que tú solo te dediques a
            coleccionar momentos inolvidables.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
