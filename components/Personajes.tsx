"use client";

import styles from "@/styles/characters.module.css";
import { CharacterButton } from "./CharacterButton";
import { useState } from "react";
import { personajesData } from "@/data/personajes";


export const Personajes = () => {
  const [selected, setSelected] = useState<number>(1);
  const personaje = personajesData.find((p) => p.item === selected);

  return (
    <div
      className={`relative w-full h-screen ${styles.characterContainer} overflow-hidden`}
    >
      <div
        className={`h-full w-full max-w-280 bg-[#1E081C] ${styles.clippy1} p-10`}
      >
        <div className={`text-amber-500 w-full`}>
          <div>
            <h1>Personajes</h1>
            <p className={`w-full max-w-120`}>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi,
              quidem! Blanditiis, molestiae unde magnam est perferendis maiores.
              Suscipit, explicabo tempore.
            </p>
          </div>
          <div className={`w-full flex gap-5 mt-10`}>
            <CharacterButton
              index={1}
              onClick={setSelected}
              selected={selected}
            />
            <CharacterButton
              index={2}
              onClick={setSelected}
              selected={selected}
            />
            <CharacterButton
              index={3}
              onClick={setSelected}
              selected={selected}
            />
            <CharacterButton
              index={4}
              onClick={setSelected}
              selected={selected}
            />
          </div>
          <div className={`mt-10 w-full max-w-150`}>
            <h2 className={`text-3xl font-bold`}>{personaje?.nombre}</h2>
            {personaje?.descripcion.map((parrafo, i) => (
              <p key={i} className="mb-2">
                {parrafo}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className={`absolute w-180 h-full max-w-full top-0 right-0 z-100 ${selected === 1 ? styles.characterImage1 : selected === 2 ? styles.characterImage2 : selected === 3 ? styles.characterImage3 : styles.characterImage4}`}></div>
   
    </div>
  );
};
