
import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const targetDate = new Date("January 1, 2027 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const difference = targetDate - Date.now();

      if (difference <= 0) {
        setCelebrating(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <main className="container">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      {!celebrating ? (
        <section className="content">
          <p className="eyebrow">A NEW BEGINNING AWAITS</p>

          <h1>
            Goodbye <span>2026</span>
          </h1>

          <p className="subtitle">
            Get ready to welcome a year full of possibilities.
          </p>

          <div className="countdown">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div className="time-card" key={unit}>
                <strong>{String(value ?? 0).padStart(2, "0")}</strong>
                <span>{unit}</span>
              </div>
            ))}
          </div>

          <p className="bottom-text">
            Every second brings a new opportunity ✨
          </p>
        </section>
      ) : (
        <section className="celebration">
          <div className="fireworks">🎆 ✨ 🎇</div>

          <p className="eyebrow">A BRAND NEW CHAPTER BEGINS</p>

          <h1 className="new-year">
            Happy New Year
            <span>2027!</span>
          </h1>

          <div className="gold-line" />

          <h2>
            May your year be prosperous!
          </h2>

          <p className="wish">
            May 2027 bring you endless happiness,
            excellent health, financial prosperity,
            remarkable success and beautiful moments.
            May every dream turn into reality and
            every new day bring you closer to greatness.
          </p>
              <p className="signature">
  With Warm Wishes & Love,
  <span>Navdeep ❤️</span>
</p>

          <h3>Cheers to new beginnings! 🥂</h3>

          <div className="fireworks">✨ 🎆 ✨</div>
        </section>
      )}

      <footer>MADE WITH ❤️ FOR A BEAUTIFUL NEW YEAR</footer>
    </main>
  );
}
