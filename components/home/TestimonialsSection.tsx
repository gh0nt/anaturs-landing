import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Laura M.",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAGKlOD-Ebrsd5MVyWR2WvsA6jCjTjfGF-rbyoH7IDwVITiGT9uJQeWeGWRF4I6Pko2qhE4nF9O6WhVefmBNS3zjifQNcKqRjcHkz_z1Z9dD_hwowbmKCR5iqzPGyhSjaGFTliNqRIHqBaUlN8SwE_6mYntnkX5k7aYngyfpZzTQl3B0P1aCY9xY5PUyMq937HbeJa5rafV9KUG99wu9TVtJDMRUORDBVFjZ_fJ6PUmjnTpmiumztlpwQX3KgHWshEujOQobv0cdZI",
      text: '"El mejor viaje de nuestras vidas, todo perfecto hasta el último detalle. Repetiremos seguro!"',
      borderColor: "border-primary",
    },
    {
      name: "Carlos y Ana",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDCpb49feNc7oejMd3TzQzNgiuWcCe6YR6b07R5gzC2A5rIXJeiiyZCSJIjfKBMqDLQLxg1pAsdWxFPGU7mBXGjmx-Effo5LX8uD-XCxtJMFWXrvAHRmBm_Jiq64ARny_D5YtaJ6LDP6lth_Rc_pNuTD1N_HHIbQW9Wp0jgLOvXEgxPfkIqi0HTBaOYoI0LGb2_dmyrE7xEX4ZHbmmBLmXzwhxzyd1cKNvBsqHxzbpKf28PN1AfMs273zofu6yd8WCyBQ6WjFNTjfQ",
      text: '"Una luna de miel inolvidable, gracias por todo el asesoramiento y la paciencia."',
      borderColor: "border-accent",
      highlight: true,
    },
    {
      name: "Sergio T.",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBp9D8hx9ObPAgESY5yntg9w6Yx4JeRSPrJ25hmfBQEXjOD3fKYucykwBCyJD6dTKzmbsrwpvAbegi1ZzzlaOYO4Jch0BxY6TRGRuW2dcEPxYiL-RA1CiTZOGyuhzWfplB09n8YX02VnZTq4RUKJg9fCz-JEFTJER6uZgs4b9Lpd8Fojk8rMKSHwppERTDn7Ivzaa36h3mCo1m3ODlAzODCh9SdEBFj7CzNBcaXCAtBm2yE2-MQUltBxkit_pzQI0Xgvyhre-Oo09c",
      text: '"Gran servicio, superaron todas nuestras expectativas con creces. Muy profesionales."',
      borderColor: "border-secondary",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="text-center mb-16 relative">
          <h2 className="text-4xl font-extrabold mb-4">
            Lo que dicen nuestros viajeros
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Experiencias reales de personas que confiaron en nosotros.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
