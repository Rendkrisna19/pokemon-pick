import React from "react";
import cardLeft1 from "./assets/ungu1.png";
import cardLeft2 from "./assets/ungu2.png";
import cardLeft3 from "./assets/ungu3.png";
import cardLeft4 from "./assets/ungu4.png";
import cardLeft5 from "./assets/ungu5.png";

export default function ContenLeft({ picks = [] }) {
  const leftCards = [cardLeft1, cardLeft2, cardLeft3, cardLeft4, cardLeft5];

  return (
    <aside className="p-2">
      <div className="space-y-2">
        {leftCards.map((bg, idx) => (
          <Row
            key={idx}
            bg={bg}
            altText={`Trainer ${idx + 1}`}
            pick={picks[idx]} // kalau ada pick untuk slot ini
          />
        ))}
      </div>
    </aside>
  );
}

function Row({ bg, altText, pick }) {
  return (
    <div className="relative flex justify-center">
      {/* background trainer (ungu) */}
      <img
        src={bg}
        alt={altText}
        draggable="false"
        className="w-full max-w-[180px] md:max-w-[200px] select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
      />
      {/* overlay Pokémon pick */}
      {pick && (
        <img
          src={pick.image}
          alt={pick.name}
          className="absolute top-[52%] left-[2%] -translate-y-1/2 h-20 w-20 z-10 object-contain"
        />

      )}
    </div>
  );
}
