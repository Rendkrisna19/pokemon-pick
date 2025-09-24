import React from "react";
import cardLeft1 from "./assets/ungu1.png";
import cardLeft2 from "./assets/ungu2.png";
import cardLeft3 from "./assets/ungu3.png";
import cardLeft4 from "./assets/ungu4.png";
import cardLeft5 from "./assets/ungu5.png";

export default function ContenLeft({
  picks = [],
  onSelectSlot,
  selectedIndex = -1,
}) {
  const leftCards = [cardLeft1, cardLeft2, cardLeft3, cardLeft4, cardLeft5];

  return (
    <aside className="p-2">
      <div className="space-y-2">
        {leftCards.map((bg, idx) => (
          <Row
            key={idx}
            bg={bg}
            altText={`Trainer ${idx + 1}`}
            pick={picks[idx]}
            isSelected={selectedIndex === idx}
            onClick={() => onSelectSlot?.(idx)}
          />
        ))}
      </div>
    </aside>
  );
}

function Row({ bg, altText, pick, isSelected, onClick }) {
  return (
    <div className="relative flex justify-center" onClick={onClick}>
      {/* background trainer (ungu) */}
      <img
        src={bg}
        alt={altText}
        draggable="false"
        className="w-full max-w-[180px] md:max-w-[200px] select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
      />

      {/* highlight ketika slot DIPILIH (glow statis) */}
      {isSelected && (
        <div
          className="absolute top-[52%] left-[2%] -translate-y-1/2 h-20 w-20 pointer-events-none z-[6]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 rounded-full bg-[#6f59f5]/35 blur-md" />
          <div className="absolute inset-0 rounded-full ring-2 ring-[#bba7ff]/80" />
        </div>
      )}

      {/* overlay Pokémon + efek sekali saat baru terisi */}
      {pick && (
        <>
          {/* efek singkat (sekali jalan) */}
          <div
            className="absolute top-[52%] left-[2%] -translate-y-1/2 h-20 w-20 pointer-events-none z-[5]"
            aria-hidden="true"
          >
            {/* pulse 2× */}
            <div
              className="absolute inset-0 rounded-full bg-[#6f59f5]/40 blur-md"
              style={{ animation: "pulse 900ms ease-out 2" }}
            />
            {/* ping 1× */}
            <span
              className="absolute inset-0 rounded-full bg-[#bba7ff]/40"
              style={{ animation: "ping 800ms ease-out 1" }}
            />
          </div>

          {/* gambar Pokémon (UKURAN & POSISI TETAP) */}
          <img
            src={pick.image}
            alt={pick.name}
            className="absolute top-[52%] left-[2%] -translate-y-1/2 h-20 w-20 z-10 object-contain"
          />
        </>
      )}
    </div>
  );
}
