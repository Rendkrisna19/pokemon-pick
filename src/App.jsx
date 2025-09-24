import React, { useMemo, useState } from 'react';
import bg from './assets/bg.png';
import Top from './top.jsx';
import Card from './card.jsx';
import ContenLeft from './contenLeft.jsx';
import ContenRight from './contenRight.jsx';
import Ban from './banButton.jsx';

// testt
function App() {
  // slot picks (5 kiri, 5 kanan)
  const [leftPicks, setLeftPicks] = useState([null, null, null, null, null]);
  const [rightPicks, setRightPicks] = useState([null, null, null, null, null]);

  // slot yang sedang dipilih user: { side: 'left'|'right', index: number } | null
  const [selectedSlot, setSelectedSlot] = useState(null);

  // pokemon yang sudah dipakai -> disable di grid
  const disabledNames = useMemo(() => {
    const names = [];
    leftPicks.forEach(p => p && names.push(p.name));
    rightPicks.forEach(p => p && names.push(p.name));
    return new Set(names);
  }, [leftPicks, rightPicks]);

  // klik pada card pokemon di grid tengah
  function handlePick({ name, image }) {
    if (!selectedSlot) return; // harus pilih trainer dulu

    const { side, index } = selectedSlot;

    if (side === 'left') {
      // hanya isi kalau slot kosong
      setLeftPicks(prev => {
        if (prev[index]) return prev;
        const next = [...prev];
        next[index] = { name, image };
        return next;
      });
    } else {
      setRightPicks(prev => {
        if (prev[index]) return prev;
        const next = [...prev];
        next[index] = { name, image };
        return next;
      });
    }

    // setelah 1 pick -> wajib pilih trainer lagi
    setSelectedSlot(null);
  }

  // klik trainer slot (kiri/kanan)
  function handleSelectTrainer(side, index) {
    // toggle: kalau klik slot yang sama, batal
    if (selectedSlot && selectedSlot.side === side && selectedSlot.index === index) {
      setSelectedSlot(null);
    } else {
      setSelectedSlot({ side, index });
    }
  }

  return (
    <div>
      {/* Background */}
      <img
        className="bg-cover bg-center h-screen w-full absolute z-0 "
        src={bg}
        alt="Background"
      />

      <div className="">
        <Top />
      </div>

      <div className="flex flex-row justify-between items-start px-10 pt-4 ">
        <div className="flex flex-col items-start gap-2 mt-10 ">
          <ContenLeft
            picks={leftPicks}
            onSelectSlot={(i) => handleSelectTrainer('left', i)}
            selectedIndex={selectedSlot?.side === 'left' ? selectedSlot.index : -1}
          />
          <Ban position="left" />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Card
            onPick={handlePick}
            disabledNames={disabledNames}
          />
        </div>

        <div className="flex flex-col items-end gap-2 mt-10 ">
          <ContenRight
            picks={rightPicks}
            onSelectSlot={(i) => handleSelectTrainer('right', i)}
            selectedIndex={selectedSlot?.side === 'right' ? selectedSlot.index : -1}
          />
          <Ban position="right" />
        </div>
      </div>
    </div>
  );
}

export default App;
