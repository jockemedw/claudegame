import { useEffect, useState } from 'react';
import { LEVELS, STR } from '../data/levels';

function useCountUp(target, duration = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(Math.round(target * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

function ProgressRing({ pct }) {
  const R = 84;
  const C = 2 * Math.PI * R;
  const [drawn, setDrawn] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(pct), 80);
    return () => clearTimeout(t);
  }, [pct]);
  const shown = useCountUp(pct);
  return (
    <div className="ring-wrap">
      <svg width="190" height="190" viewBox="0 0 190 190">
        <defs>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'var(--l1)' }} />
            <stop offset="30%" style={{ stopColor: 'var(--l2)' }} />
            <stop offset="55%" style={{ stopColor: 'var(--l3)' }} />
            <stop offset="80%" style={{ stopColor: 'var(--l4)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--l5)' }} />
          </linearGradient>
        </defs>
        <circle className="ring-track" cx="95" cy="95" r={R} fill="none" strokeWidth="11" />
        <circle
          className="ring-fill"
          cx="95" cy="95" r={R}
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="11"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - drawn / 100)}
        />
      </svg>
      <div className="ring-center">
        <div className="big">{shown}<sup>%</sup></div>
      </div>
    </div>
  );
}

export default function Journey({ lang, progress, onGoLevel }) {
  const S = STR;

  const allMustKnows = LEVELS.flatMap(l => l.tips.filter(t => t.type === 'must_know').map(t => ({ tip: t, level: l })));
  const totalMust = allMustKnows.length;
  const totalMastered = allMustKnows.filter(({ tip }) => progress[tip.id]?.status === 'mastered').length;
  const pct = totalMust === 0 ? 0 : Math.round((totalMastered / totalMust) * 100);

  const toMaster = LEVELS.map(lv => ({
    level: lv,
    tips: lv.tips.filter(t => t.type === 'must_know' && progress[t.id]?.status !== 'mastered'),
  })).filter(g => g.tips.length > 0);

  const bookmarks = LEVELS.map(lv => ({
    level: lv,
    tips: lv.tips.filter(t => progress[t.id]?.status === 'want_to_learn'),
  })).filter(g => g.tips.length > 0);

  return (
    <div className="wrap">
      <div className="journey-head">
        <ProgressRing pct={pct} />
        <div className="journey-title">
          <h1>{S.journeyTitle[lang]}</h1>
          <div className="sub">
            {S.journeySub[lang]} — {totalMastered} / {totalMust} {S.mustKnowsMastered[lang]}.
          </div>
          <div className="jbars">
            {LEVELS.map(lv => {
              const mk = lv.tips.filter(t => t.type === 'must_know');
              const done = mk.filter(t => progress[t.id]?.status === 'mastered').length;
              const lvPct = mk.length === 0 ? 0 : (done / mk.length) * 100;
              return (
                <button key={lv.id} className="jbar" style={{ '--jc': lv.color }} onClick={() => onGoLevel(lv.id)}>
                  <span className="j-roman">{String(lv.id).padStart(2, '0')}</span>
                  <span className="j-name">{lv.title[lang]}</span>
                  <span className="j-track"><span className="j-fill" style={{ width: `${lvPct}%`, display: 'block' }} /></span>
                  <span className="j-count">{done}/{mk.length}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="journey-section">
        <div className="section-heading">
          <h2>{S.toMaster[lang]}</h2>
          {toMaster.length > 0 ? (
            <span className="tag">{toMaster.reduce((a, g) => a + g.tips.length, 0)} {S.remaining[lang]}</span>
          ) : (
            <span className="tag" style={{ color: 'var(--good)' }}>{S.allDone[lang]}</span>
          )}
        </div>
        {toMaster.length === 0 ? (
          <div className="empty-card" style={{ marginTop: 20 }}>{S.emptyMaster[lang]}</div>
        ) : (
          <div style={{ marginTop: 20 }}>
            {toMaster.map(g => (
              <button
                key={g.level.id}
                className="jcard"
                style={{ '--jc': g.level.color }}
                onClick={() => onGoLevel(g.level.id)}
              >
                <span className="head">
                  <span className="chip">{S.level[lang]} {String(g.level.id).padStart(2, '0')}</span>
                  <span className="jcard-title">{g.level.title[lang]}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </span>
                <ul>
                  {g.tips.map(t => <li key={t.id}>{t.title[lang]}</li>)}
                </ul>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="journey-section" style={{ marginBottom: 56 }}>
        <div className="section-heading">
          <h2>{S.bookmarks[lang]}</h2>
          <span className="tag">{bookmarks.reduce((a, g) => a + g.tips.length, 0)} {S.bookmarked[lang]}</span>
        </div>
        {bookmarks.length === 0 ? (
          <div className="empty-card" style={{ marginTop: 20 }}>{S.emptyBookmarks[lang]}</div>
        ) : (
          <div style={{ marginTop: 20 }}>
            {bookmarks.map(g => (
              <button
                key={g.level.id}
                className="jcard"
                style={{ '--jc': 'var(--coral)' }}
                onClick={() => onGoLevel(g.level.id)}
              >
                <span className="head">
                  <span className="chip">{S.level[lang]} {String(g.level.id).padStart(2, '0')} · {g.level.title[lang]}</span>
                  <span className="arrow" style={{ marginLeft: 'auto' }} aria-hidden="true">→</span>
                </span>
                <ul>
                  {g.tips.map(t => <li key={t.id}>{t.title[lang]}</li>)}
                </ul>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
