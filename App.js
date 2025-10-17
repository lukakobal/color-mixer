import React, { useState } from "react";

export default function App() {
  // state za rdečo, zeleno in modro komponento (0–255)
  const [r, setR] = useState(120);
  const [g, setG] = useState(150);
  const [b, setB] = useState(200);

  // sestavi rgb string za CSS
  const rgb = `rgb(${r}, ${g}, ${b})`;

  // funkcija za ponastavitev
  function reset() {
    setR(120);
    setG(150);
    setB(200);
  }

  return (
    <div className="app">
      <h1 className="title">Color Mixer 🎨</h1>

      <div className="preview" style={{ background: rgb }}>
        <div className="preview-text">{rgb}</div>
      </div>

      <div className="controls">
        <label className="control">
          R:
          <input
            type="range"
            min="0"
            max="255"
            value={r}
            onChange={(e) => setR(Number(e.target.value))}
          />
          <span>{r}</span>
        </label>

        <label className="control">
          G:
          <input
            type="range"
            min="0"
            max="255"
            value={g}
            onChange={(e) => setG(Number(e.target.value))}
          />
          <span>{g}</span>
        </label>

        <label className="control">
          B:
          <input
            type="range"
            min="0"
            max="255"
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
          />
          <span>{b}</span>
        </label>

        <div className="buttons">
          <button onClick={() => setR(Math.min(255, r + 10))}>+R</button>
          <button onClick={() => setR(Math.max(0, r - 10))}>-R</button>

          <button onClick={() => setG(Math.min(255, g + 10))}>+G</button>
          <button onClick={() => setG(Math.max(0, g - 10))}>-G</button>

          <button onClick={() => setB(Math.min(255, b + 10))}>+B</button>
          <button onClick={() => setB(Math.max(0, b - 10))}>-B</button>
        </div>

        <div className="bottom">
          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
