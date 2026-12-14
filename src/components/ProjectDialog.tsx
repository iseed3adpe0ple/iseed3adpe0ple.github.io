import { useEffect, useRef } from 'react';
import type { Project } from '../content';
import Shot from './Shot';

export default function ProjectDialog({ project, onClose, closeLabel, noShot }:
  { project: Project | null; onClose: () => void; closeLabel: string; noShot: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const p = project?.dialog;
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dlg-title"
      onClick={e => { if (e.target === ref.current) ref.current.close(); }}>
      {project && p && (
        <div className={'sheet ' + project.color}>
          <button className="close" aria-label={closeLabel} onClick={() => ref.current!.close()}>×</button>
          <span className="label">{p.label}</span>
          <h3 id="dlg-title">{p.title}</h3>
          <p className="muted">{p.text}</p>
          <Shot src={project.shot} alt={p.title} fallback={noShot} />
          <div className="facts">
            {p.facts.map(([k, v]) => <div key={k}>{k}<b>{v}</b></div>)}
          </div>
          {p.bullets && <ul className="clean">{p.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
          <div className="btns">
            {p.links.map((l, i) => (
              <a key={l.href} className={'btn' + (i === 0 ? ' primary' : '')} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
