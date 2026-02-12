import DestinationCard from "./DestinationCard";

export default function FeaturedExperiencesSection() {
  const destinations = [
    {
      title: "Caribe Paradisiaco",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCI1lvCt7WgTY2S04vKYrwjb2ZHI5EyzuSs1iYT3rSp5LG2hmg8QPL4b_eo3VL82ZS7uqw8_7kx_oxyeTCYuzET2qqRLR_iSOyN40GWd7uXvS9bYkiEE4LKTYHzdeYV9Vh9C-v-ob0zPItyuDHAzFEIX30PJk3xQ7FIXUzRq5_qLHCsb4QS6LdvJw--Ke2Mzev-8PYUSDVCR2tb50GOvU173r43pZyum86rxhTGqOl8yGll1Q98jj4A6Z3jIVQvJIr1sYMPofk4Nx0",
      price: "Desde 899€",
    },
    {
      title: "Aventura en Los Alpes",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBj5qYBLOox1id6hV42D5T1a9isG2BbI2iprl6aL6uXKLiE85eN2LBQmylmVrx44PbYQwFjnRA8eyhFqIWu_y_g-uI6bA-eU0exn6sWTAZ5C_ybhdkznK2xUuD4BpUDFx_r9lUzyo36cq8KicnBEScjk1Qr6YghE-DwZwDmxIN5vb1ZYTZdvRwlfvpU5NEmOaDKI1AqRhINx7JRj61yJmXS6k_OakHNmYkAizLXark1CjHsPC_D-fGljSvz4N0v2jTECBK6iJg0nak",
      price: "Desde 750€",
    },
    {
      title: "Magia de París",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDHFIEsv5aArTZQDxlCORMjck9_7n8PyTb_sVJK2-JjAHRiBq09p152KIUxK8nK9PSxHJDywSUr7OMRS7bIwD284MvGzCdquQILB7SOcGPg9yCTeyKdpPh8cp80EnHNOmrRxaS9q34txMoETL3k7coEYet5bhnJ8T-F31VfPbrNe-9XX-PGJbsyZq8WQ8CoT2OOOgUZbiWQckzEIqtBLwPEsD8T5C-EimHKBWgHcRLYlOIGzlAp4oA7GKdS0J6Za7n_VJ0tUySkUe8",
      price: "Desde 680€",
    },
    {
      title: "Tesoros de Perú",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDp-J5Yqy61wgYE2_H5ng1NxmwW0_s4Hze1wx0N2lQcGge8nefic9V8FlwftnRtvzn2ZOAvlN1iquVE6r2aV9CYpqW5OreRDG8aN5vdIBxVbmYCtbDljAngk4NTfXA7zBfQGFc-c4XmuAMH3M_S2vwuYlVMIWwjcCeEntVZBbCoGtojNe7QqkQ_zTTSVXH81Twy6wYD8QTmH4ow2mty5LocK8PjUiBxC277YlVgH1LT9YuVB-ikusLjAY1QJXGmYiXaRZSSKEtyIJ4",
      price: "Desde 1200€",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold mb-4">
              Experiencias Destacadas
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Selección de nuestras rutas más exclusivas, diseñadas para los
              viajeros más exigentes.
            </p>
          </div>
          <a
            className="text-primary font-bold flex items-center gap-2 group"
            href="#"
          >
            Ver todos los destinos
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} {...destination} />
          ))}
        </div>
      </div>
    </section>
  );
}
