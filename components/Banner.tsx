"use client";

import styles from "@/styles/banner.module.css";
import { useEffect, useState } from "react";
import Image from "next/image";
import banner from "@/public/banner.webp";
import espectro from "@/public/espectro_banner.webp";
import niebla from "@/public/niebla1.webp";
import niebla4 from "@/public/niebla4.webp";

export const Banner = () => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Retraso de 1 segundo antes de mostrar el texto
    const timer = setTimeout(() => {
      setShowText(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen">
      <Image src={banner} alt="Banner" fill />
      <Image src={niebla} alt="Niebla" fill className={`${styles.fogAnimation} scale-125`} />

      <Image
        src={espectro}
        alt="Espectro"
        className={`absolute top-1/2 left-1/3 w-80 h-auto -translate-y-1/2 -translate-x-1/2 opacity-70 ${styles.specterAnimation}`}
      />


      <div className="absolute top-10 left-50 text-amber-500 text-xl w-120 text-center">
        Adéntrate en las sombras de Tunja y descubre el poder de sus leyendas
        rurales hechas cine
      </div>

      <Image
        src={niebla4}
        alt="Niebla"
        className={`absolute w-150 h-auto top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${styles.fogFloat} scale-200`}
      />

      <div
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/3 text-amber-500 text-7xl font-bold uppercase transition-all duration-2000 ease-out text-center
          ${showText ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
      >
        Umbrío
        <div className={`text-3xl`}>Lorem ipsum dolor sit amet.</div>
        
      </div>
    </div>
  );
};
