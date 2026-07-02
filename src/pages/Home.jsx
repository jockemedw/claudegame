import { useState } from 'react';
import { LEVELS, STR } from '../data/levels';
import Gawd from '../components/Gawd';
import useInView from '../hooks/useInView';

function Rise({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`rise${inView ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={delay ? { '--rise-delay': `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function HeroClawd({ lang }) {
  const [msg, setMsg] = useState(null);
  const [mood, setMood] = useState('idle');
  const S = STR;
  const lines = [
    S.clawdHello[lang],
    S.clawdLevel[lang],
    lang === 'sv' ? 'Sex trappsteg. Vi tar dem ett i taget.' : 'Six steps. We take them one at a time.',
  ];
  function speak() {
    const m = lines[Math.floor(Math.random() * lines.length)];
    setMsg(m);
    setMood('talking');
    clearTimeout(window.__gawdHomeTimer);
    window.__gawdHomeTimer = setTimeout(() => { setMsg(null); setMood('idle'); }, 2600);
  }
  return <Gawd size={88} mood={mood} message={msg} onClick={speak} />;
}

export default function Home({ lang, onStart, onJourney, onPickLevel, progressFor }) {
  const S = STR;
  const sv = lang === 'sv';

  const tierFor = (id) =>
    id < 3 ? S.tierBeginner[lang] : id < 5 ? S.tierIntermediate[lang] : S.tierAdvanced[lang];

  const marqueeItems = LEVELS.map(lv => ({ id: lv.id, text: lv.title[lang], color: lv.color }));

  const notes = [
    {
      glyph: '✦',
      c: 'var(--l3)', cSoft: 'var(--l3-soft)',
      title: sv ? 'Sex mentala modeller' : 'Six mental models',
      body: sv
        ? 'Inte 100 promptar att memorera — sex sätt att tänka om AI, byggda på varandra. Från sökmotor till infrastruktur.'
        : 'Not 100 prompts to memorize — six ways of thinking about AI that build on each other. From search engine to infrastructure.',
    },
    {
      glyph: '⇄',
      c: 'var(--l2)', cSoft: 'var(--l2-soft)',
      title: sv ? 'Prova, inte bara läs' : 'Try it, don’t just read it',
      body: sv
        ? 'Varje tips är interaktivt: före/efter-jämförelser, quiz och avslöjanden som visar exakt varför formuleringen spelar roll.'
        : 'Every tip is interactive: before/after comparisons, quizzes and reveals that show exactly why the wording matters.',
    },
    {
      glyph: '◎',
      c: 'var(--l1)', cSoft: 'var(--l1-soft)',
      title: sv ? 'Din takt, ditt spår' : 'Your pace, your trail',
      body: sv
        ? 'Bocka av steg, markera vad du bemästrat och vad du vill lära dig. Allt sparas lokalt — ingen inloggning.'
        : 'Check off steps, mark what you’ve mastered and what you want to learn. Saved locally — no login.',
    },
  ];

  return (
    <div className="wrap">
      {/* ---- Hero ---- */}
      <section className="hero">
        <div>
          <div className="hero-eyebrow">
            <span className="dot" />
            {sv ? 'En fältguide till att tänka med Claude' : 'A field guide to thinking with Claude'}
          </div>
          <h1>
            {sv ? <>Bli flytande i Claude.<br /><em>Sex nivåer.</em></> : <>Become fluent in Claude.<br /><em>Six levels.</em></>}
          </h1>
          <p className="hero-lede">{S.introLede[lang]}</p>
          <div className="hero-ctas">
            <button className="btn" onClick={onStart}>{S.start[lang]} →</button>
            <button className="btn ghost" onClick={onJourney}>{S.jumpJourney[lang]}</button>
          </div>
          <div className="hero-hint">
            {sv ? 'Gratis · Ingen inloggning · Svenska & engelska' : 'Free · No login · English & Swedish'}
          </div>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="stairs">
            {LEVELS.map((lv, i) => (
              <button
                key={lv.id}
                className="stair"
                tabIndex={-1}
                onClick={() => onPickLevel(lv.id)}
                style={{
                  '--stair-c': lv.color,
                  height: `${((i + 1) / 6) * 100}%`,
                  animationDelay: `${i * 90}ms`,
                }}
              >
                <span className="stair-num">{String(lv.id).padStart(2, '0')}</span>
              </button>
            ))}
            <div className="stairs-clawd" style={{ left: 'calc(25% - 58px)', bottom: 'calc(33.33% - 8px)' }}>
              <HeroClawd lang={lang} />
            </div>
            <div className="stairs-caption">
              <span>{sv ? 'Nivå 01 · Fråga' : 'Level 01 · Ask'}</span>
              <span>{sv ? 'Nivå 06 · Orkestrera' : 'Level 06 · Orchestrate'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Marquee ---- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <span key={copy} className="marquee-item">
              {marqueeItems.map(item => (
                <span key={`${copy}-${item.id}`} className="marquee-item" style={{ '--m-c': item.color }}>
                  <span className="spark">✦</span>
                  {String(item.id).padStart(2, '0')} — {item.text}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ---- Level index ---- */}
      <section className="lvx-section">
        <Rise>
          <div className="section-heading">
            <h2>{sv ? 'Resan i sex nivåer' : 'The six levels'}</h2>
            <span className="tag">{S.level1To6[lang]}</span>
          </div>
        </Rise>
        <div>
          {LEVELS.map((lv, i) => {
            const p = progressFor(lv.id);
            const dots = Array.from({ length: p.mustKnowTotal }, (_, k) => k < p.mastered);
            return (
              <Rise key={lv.id} delay={Math.min(i * 60, 240)}>
                <button className="lvx" style={{ '--c': lv.color }} onClick={() => onPickLevel(lv.id)}>
                  <span className="lvx-num">{String(lv.id).padStart(2, '0')}</span>
                  <span>
                    <span className="lvx-title" style={{ display: 'block' }}>{lv.title[lang]}</span>
                    <span className="lvx-model">{lv.model[lang]}</span>
                  </span>
                  <span className="lvx-meta">
                    <span className="lvx-tier">{tierFor(lv.id)}</span>
                    <span className="lvx-dots">
                      {dots.map((on, k) => (
                        <span key={k} className={`lvx-dot${on ? ' on' : ''}`} />
                      ))}
                    </span>
                  </span>
                  <span className="lvx-arrow" aria-hidden="true">→</span>
                </button>
              </Rise>
            );
          })}
        </div>
      </section>

      {/* ---- Three principles ---- */}
      <section className="notes">
        {notes.map((n, i) => (
          <Rise key={i} delay={i * 90}>
            <div className="note-card" style={{ '--note-c': n.c, '--note-c-soft': n.cSoft }}>
              <div className="note-glyph">{n.glyph}</div>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </div>
          </Rise>
        ))}
      </section>

      {/* ---- CTA band ---- */}
      <Rise>
        <div className="cta-band">
          <div className="cta-inner">
            <p className="cta-quote">
              {sv
                ? 'Verktyget är inte det svåra. Sättet att tänka är det.'
                : 'The tool isn’t the hard part. The way of thinking is.'}
            </p>
            <div className="cta-sub">
              {sv ? 'Börja där du står — nivå ett väntar' : 'Start where you stand — level one is waiting'}
            </div>
            <button className="btn" onClick={onStart}>{S.start[lang]} →</button>
          </div>
        </div>
      </Rise>
    </div>
  );
}
