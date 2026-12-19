import { useEffect, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

function Digits({ value }) {
  return (
    <span className="tiles">
      {pad(value).split('').map((d, i) => (
        <span className="tile" key={i}>{d}</span>
      ))}
    </span>
  );
}

export default function Timer({ endAt, onExpire }) {
  const [left, setLeft] = useState(() => Math.max(0, endAt - Date.now()));
  const fired = useRef(false);

  useEffect(() => {
    fired.current = false;
    const tick = () => {
      const l = Math.max(0, endAt - Date.now());
      setLeft(l);
      if (l <= 0 && !fired.current) {
        fired.current = true;
        onExpire();
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [endAt, onExpire]);

  const total = Math.ceil(left / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return (
    <div className={`timer${total <= 300 ? ' low' : ''}`} role="timer" aria-label="เวลาที่เหลือ">
      <div className="clock">
        <Digits value={m} />
        <span className="colon">:</span>
        <Digits value={s} />
      </div>
      <div className="clock-labels">
        <span>minutes</span>
        <span>seconds</span>
      </div>
    </div>
  );
}
