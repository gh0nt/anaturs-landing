"use client";
import logo from "../public/assets/logo-anaturs-nobg.png";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="h-20 sticky top-0 z-50 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            alt="ANATURS Logo"
            className="h-20 w-auto"
            src={logo}
            width={48}
            height={48}
          />
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/about">
            <button className="bg-pink-500 text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
              Contactar
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}
