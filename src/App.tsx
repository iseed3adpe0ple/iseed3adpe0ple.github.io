import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import { content, LINKS, SKILLS, TICKER } from './content';
import type { Job, Lang, Project } from './content';
import Background from './components/Background';
import Counter from './components/Counter';
import { Drop, MoreButton } from './components/Drop';
import Piano from './components/Piano';
import ProjectDialog from './components/ProjectDialog';
import Shot from './components/Shot';
import { finePointer, reduceMotion } from './motion';

type Theme = 'dark' | 'light';

function startLang(): Lang {
  const saved = localStorage.getItem('lang');
  if (saved === 'ru' || saved === 'en') return saved;
  return /^(ru|kk)/i.test(navigator.language) ? 'ru' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(startLang);
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const [skill, setSkill] = useState<string | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [toast, setToast] = useState(false);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    localStorage.setItem('lang', lang);
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#14100d' : '#f6f1e9');
    localStorage.setItem('theme', theme);
  }, [theme]);

  // cards fade in as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        (e.target as HTMLElement).style.setProperty('--d', i * 0.07 + 's');
        // an attribute, not a class: React rewrites className on re-render and would drop it
        e.target.setAttribute('data-in', ''); io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // soft spotlight that follows the cursor inside a card
  const spot = finePointer() && !reduceMotion();
  function onGridMove(e: RPointerEvent) {
    const card = (e.target as HTMLElement).closest<HTMLElement>('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  }

  const match = (skills: string[]) => (skill && skills.includes(skill) ? ' match' : '');

  const toastTimer = useRef(0);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(LINKS.email); } catch { /* the toast shows the address anyway */ }
    setToast(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(false), 2200);
  }

  const allCourses = t.courses.top.length + t.courses.rest.length;

  return (
    <>
      <Background theme={theme} />

      <header className="bar">
        <span className="logo" aria-hidden="true">DB<b>.</b></span>
        <div className="bar-right">
          <div className="pill" role="group" aria-label={t.ui.language}>
            {(['ru', 'en'] as Lang[]).map(l => (
              <button key={l} lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <div className="pill" role="group" aria-label={t.ui.theme}>
            <button aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>{t.ui.dark}</button>
            <button aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>{t.ui.light}</button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <div className={'grid' + (skill ? ' filtering' : '')} onPointerMove={spot ? onGridMove : undefined}>

          <section className="card hero s3 r2 c-peach reveal">
            <span className="label">{t.hero.label}</span>
            <div>
              <h1>
                <span className="w"><span key={t.hero.first}>{t.hero.first}</span></span>{' '}
                <span className="w"><span key={t.hero.last} style={{ animationDelay: '.12s' }}>{t.hero.last}</span></span>
              </h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="ticker">
                <span className="sr-only">{t.hero.skills}: {TICKER.join(', ')}</span>
                <div className="ticker-track" aria-hidden="true">
                  {[...TICKER, ...TICKER].map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
            <div className="btns">
              <a className="btn primary" href={LINKS.cv[lang]} download>{t.hero.download}</a>
              <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </section>

          <section className="card reveal">
            <div className="status"><span className="dot" aria-hidden="true"></span>{t.status.title}</div>
            <p className="muted">{t.status.sub}</p>
            <dl className="langs" aria-label={t.status.langsLabel}>
              {t.status.langs.map(([name, level]) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}
            </dl>
          </section>

          <section className="card c-sun reveal">
            <span className="label">{t.counter.label}</span>
            <div className="big"><Counter to={3} /><small>{t.counter.unit}</small></div>
            <p className="muted">{t.counter.sub}</p>
          </section>

          {t.jobs.map((job, i) => <JobCard key={i} id={'job' + i} job={job} whatIDid={t.ui.whatIDid} cls={match(job.skills)} />)}

          {t.projects.map(p => (
            <section key={p.id} data-skills={p.skills.join(' ')} tabIndex={0} role="button" aria-label={t.ui.more(p.title)}
              className={`card clickable reveal ${p.color} ${p.wide ? 's2 r2' : ''}${match(p.skills)}`}
              onClick={() => setProject(p)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProject(p); } }}>
              <div className="proj-top">
                <div><span className="label">{lang === 'ru' ? 'Проект' : 'Project'}</span><h2>{p.title}</h2></div>
                <span className="arrow" aria-hidden="true">→</span>
              </div>
              <p className="muted">{p.short}</p>
              {p.wide && <Shot src={p.shot} alt={p.title} fallback={t.ui.noShot} />}
              <div className="chips" style={p.wide ? undefined : { marginTop: 'auto' }}>
                {p.chips.map(c => <span key={c} className="chip">{c}</span>)}
              </div>
            </section>
          ))}

          <section className="card s2 reveal">
            <div className="meta"><span className="label">{t.skills.label}</span><span className="hint">{t.skills.hint}</span></div>
            <div className="chips">
              {SKILLS.map(s => (
                <button key={s.id} className="chip" aria-pressed={skill === s.id}
                  onClick={() => setSkill(skill === s.id ? null : s.id)}>{s.name}</button>
              ))}
            </div>
          </section>

          <Courses t={t} total={allCourses} cls={match(t.courses.skills)} />

          <section className="card c-green reveal">
            <span className="label">{t.extra.label}</span>
            <h2>{t.extra.title}</h2>
            <p className="muted">{t.extra.text}</p>
          </section>

          <Piano {...t.piano} />

          <section className="card s4 contact c-peach reveal">
            <div><span className="label">{t.contact.label}</span><h2>{t.contact.title}</h2></div>
            <div className="btns">
              <button className="btn primary" onClick={copyEmail}>{t.contact.copy}</button>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </section>
        </div>
      </main>

      <ProjectDialog project={project} onClose={() => setProject(null)} closeLabel={t.ui.close} noShot={t.ui.noShot} />

      <div className={'toast' + (toast ? ' on' : '')} role="status">
        {toast ? `${t.ui.copied}: ${LINKS.email}` : ''}
      </div>
    </>
  );
}

function JobCard({ id, job, whatIDid, cls }: { id: string; job: Job; whatIDid: string; cls: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={`card s2 top reveal ${job.color}${cls}`} data-skills={job.skills.join(' ')}>
      <div className="meta"><span className="label">{job.label}</span><span>{job.dates}</span></div>
      <h2>{job.title}</h2>
      <p className="muted">{job.sub}</p>
      <MoreButton controls={id} open={open} onClick={() => setOpen(!open)}>{whatIDid}</MoreButton>
      <Drop id={id} open={open}>
        <div className="drop-inner">
          <ul className="clean">
            {job.bullets.map((b, i) => <li key={b} style={{ '--i': i } as React.CSSProperties}>{b}</li>)}
          </ul>
          <div className="chips fall" style={{ '--i': job.bullets.length } as React.CSSProperties}>
            {job.chips.map(c => <span key={c} className="chip">{c}</span>)}
          </div>
        </div>
      </Drop>
    </section>
  );
}

function Courses({ t, total, cls }: { t: (typeof content)[Lang]; total: number; cls: string }) {
  const [open, setOpen] = useState(false);
  const c = t.courses;
  return (
    <section className={'card s2 c-sun reveal' + cls} data-skills={c.skills.join(' ')}>
      <div className="meta"><span className="label">{c.label}</span><span>{c.years}</span></div>
      <p className="hint"><span className="now-dot"></span>{c.legend}</p>
      <div className="chips">
        {c.top.map(x => <span key={x.name} className={'chip' + (x.now ? ' now' : '')}>{x.name}</span>)}
      </div>
      <Drop id="courses-more" open={open}>
        <div className="chips" style={{ paddingTop: 7 }}>
          {c.rest.map((x, i) => (
            <span key={x.name} className={'chip fall' + (x.now ? ' now' : '')} style={{ '--i': i } as React.CSSProperties}>{x.name}</span>
          ))}
        </div>
      </Drop>
      <MoreButton controls="courses-more" open={open} onClick={() => setOpen(!open)}>
        {open ? t.ui.collapse : t.ui.showAll(total)}
      </MoreButton>
    </section>
  );
}
