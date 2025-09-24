import React, { useMemo, useState } from 'react';
import bg from './assets/bg.png';
import Top from './top.jsx';
import Card from './card.jsx';
import ContenLeft from './contenLeft.jsx';
import ContenRight from './contenRight.jsx';
import Ban from './banButton.jsx';

//testt
function App() {
  const [picks, setPicks] = useState([]);         // [{name, image, side, order}]
  const [nextSide, setNextSide] = useState('left'); // 'left' -> 'right' -> bergantian

  const disabledNames = useMemo(
    () => new Set(picks.map(p => p.name)),
    [picks]
  );

  function handlePick({ name, image }) {
    if (disabledNames.has(name)) return;
    const side = nextSide;
    const order = picks.length + 1;
    setPicks(prev => [...prev, { name, image, side, order }]);
    setNextSide(prev => (prev === 'left' ? 'right' : 'left'));
  }

  const picksLeft  = picks.filter(p => p.side === 'left');
  const picksRight = picks.filter(p => p.side === 'right');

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
          <ContenLeft picks={picksLeft} />
          <Ban position="left"/>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Card
            onPick={handlePick}
            picks={picks}
            disabledNames={disabledNames}
            nextSide={nextSide}
          />
        </div>

        <div className="flex flex-col items-end gap-2 mt-10 ">
          <ContenRight picks={picksRight} />
          <Ban position="right"/>
        </div>
      </div>
    </div>
  );
}

export default App;
