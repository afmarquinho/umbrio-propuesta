import { personajesData } from "@/data/personajes";
import Image from "next/image";

type Props = {
  index: number;
   onClick: (index: number) => void;
   selected: number;
};

export const CharacterButton = ({ index, onClick, selected }: Props) => {
  const personaje = personajesData.find((p) => p.item === index);
  return (
    <button
      className={`w-20 h-20 rounded-full flex items-center justify-center overflow-hidden cursor-pointer ${
        selected === index ? "ring-4 ring-[#8b2484]" : "bg-amber-500"
      }`}
      onClick={() => onClick(index)}
    >
      {personaje ? (
        <Image
          src={personaje.imagenBusto}
          alt={personaje.nombre}
          width={80} // tamaño del busto dentro del botón
          height={80}
          className="object-cover rounded-full"
        />
      ) : (
        <span>?</span> // fallback si no existe personaje
      )}
    </button>
  );
};
