import Image from "next/image";

interface TestimonialCardProps {
  name: string;
  avatar: string;
  text: string;
  borderColor: string;
  highlight?: boolean;
}

export default function TestimonialCard({
  name,
  avatar,
  text,
  borderColor,
  highlight = false,
}: TestimonialCardProps) {
  return (
    <div
      className={`bg-slate-50 dark:bg-slate-800 p-10 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm ${
        highlight ? "border-b-primary/30 border-b-4" : ""
      }`}
    >
      <div className="flex items-center gap-4 mb-6">
        <Image
          alt={name}
          className={`w-14 h-14 rounded-full border-2 ${borderColor}`}
          src={avatar}
          width={56}
          height={56}
        />
        <div>
          <h4 className="font-bold">{name}</h4>
          <div className="flex text-secondary text-sm">★★★★★</div>
        </div>
      </div>
      <p className="text-lg italic text-slate-600 dark:text-slate-300 font-light">
        {text}
      </p>
    </div>
  );
}
