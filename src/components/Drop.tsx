import type { ReactNode } from 'react';

// A drop-down list: the panel grows open and its items fall in one by one (see .drop in styles.css).
export function Drop({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <div id={id} className={'drop' + (open ? ' open' : '')} inert={!open}>
      <div>{children}</div>
    </div>
  );
}

export function MoreButton({ controls, open, onClick, children }:
  { controls: string; open: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button className="more" aria-expanded={open} aria-controls={controls} onClick={onClick}>
      {children} <span className="chev" aria-hidden="true">▾</span>
    </button>
  );
}
