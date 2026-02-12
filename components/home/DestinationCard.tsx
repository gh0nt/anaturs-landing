import Image from "next/image";

interface DestinationCardProps {
  title: string;
  image: string;
  price: string;
}

export default function DestinationCard({
  title,
  image,
  price,
}: DestinationCardProps) {
  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
      <div className="relative h-72 overflow-hidden">
        <Image
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          src={image}
          width={400}
          height={288}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900">
          {price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <button className="w-full py-3  text-white rounded-xl font-bold hover:bg-pink-600 transition-colors bg-pink-500">
          Explorar
        </button>
      </div>
    </div>
  );
}
