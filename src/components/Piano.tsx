import { useEffect, useRef } from 'react';
import { reduceMotion } from '../motion';

const WHITE = [0, 2, 4, 5, 7, 9, 11];                 // semitones from C
const BLACK = [[1, 9.8], [3, 24.1], [6, 52.6], [8, 66.9], [10, 81.2]]; // [semitone, left %]
const KEYMAP: Record<string, number> = { a: 0, s: 2, d: 4, f: 5, g: 7, h: 9, j: 11, w: 1, e: 3, t: 6, y: 8, u: 10 };

let audio: AudioContext | undefined;

function tone(n: number) {
  audio ??= new AudioContext();
  const f = 261.63 * Math.pow(2, n / 12), t = audio.currentTime, g = audio.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
  [1, 2, 3].forEach((h, i) => {
    const o = audio!.createOscillator(), og = audio!.createGain();
    o.type = i ? 'sine' : 'triangle'; o.frequency.value = f * h; og.gain.value = [1, .3, .12][i];
    o.connect(og).connect(g); o.start(t); o.stop(t + 1.5);
  });
  g.connect(audio.destination);
}

export default function Piano({ label, title, hint, notes, sharps }:
  { label: string; title: string; hint: string; notes: string[]; sharps: string[] }) {
  const card = useRef<HTMLElement>(null);
  const keys = useRef<HTMLDivElement>(null);

  function play(n: number) {
    const key = keys.current?.querySelector<HTMLButtonElement>(`[data-n="${n}"]`);
    if (!key || !card.current) return;
    tone(n);
    key.classList.add('down'); setTimeout(() => key.classList.remove('down'), 160);
    if (reduceMotion()) return;
    const kr = key.getBoundingClientRect(), cr = card.current.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'note'; s.textContent = ['♪', '♫', '♩'][n % 3];
    s.style.left = (kr.left - cr.left + kr.width / 2 - 6) + 'px';
    s.style.top = (kr.top - cr.top - 10) + 'px';
    s.style.setProperty('--r', (Math.random() * 40 - 20) + 'deg');
    card.current.appendChild(s); setTimeout(() => s.remove(), 1200);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !(k in KEYMAP)) return;
      if (document.querySelector('dialog[open]')) return;
      if ((e.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
      play(KEYMAP[k]);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  return (
    <section className="card piano reveal" ref={card}>
      <span className="label">{label}</span>
      <h2>{title}</h2>
      <p className="hint">{hint}</p>
      <div className="keys" ref={keys}>
        {WHITE.map((n, i) => (
          <button key={n} className="w" data-n={n} aria-label={notes[i]} onPointerDown={() => play(n)}>
            <span aria-hidden="true">{notes[i]}</span>
          </button>
        ))}
        {BLACK.map(([n, left], i) => (
          <button key={n} className="b" data-n={n} style={{ left: left + '%' }} aria-label={sharps[i]} onPointerDown={() => play(n)} />
        ))}
      </div>
    </section>
  );
}
