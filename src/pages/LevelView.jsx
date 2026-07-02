import { LEVELS, STR } from '../data/levels';
import TipMustKnow from '../components/TipMustKnow';
import TipNice from '../components/TipNice';
import useInView from '../hooks/useInView';

function Rise({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`rise${inView ? ' in' : ''}`} style={delay ? { '--rise-delay': `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

export default function LevelView({ level, lang, progress, updateProgress, clearProgress, onGoLevel, progressFor }) {
  const mustKnows = level.tips.filter(t => t.type === 'must_know');
  const niceToHaves = level.tips.filter(t => t.type === 'nice_to_have');
  const S = STR;
  const sv = lang === 'sv';

  const p = progressFor(level.id);
  const pct = p.mustKnowTotal === 0 ? 0 : Math.round((p.mastered / p.mustKnowTotal) * 100);

  // Theme-aware level tokens (the data's colorDeep hexes are light-theme only)
  const styleVars = {
    '--lv-color': `var(--l${level.id})`,
    '--lv-soft': `var(--l${level.id}-soft)`,
    '--lv-deep': `var(--l${level.id}-deep)`,
  };

  return (
    <div style={styleVars}>
      <header className="level-hero">
        <div className="level-hero-inner">
          <div className="lv-watermark" aria-hidden="true">{String(level.id).padStart(2, '0')}</div>
          <div className="lv-head-copy">
            <div className="lv-eyebrow">
              <span className="dot" />
              {S.level[lang]} {level.id} / 6 · {S.mentalModel[lang]}
            </div>
            <h1 className="lv-title">{level.title[lang]}</h1>
            <div className="lv-model">“{level.model[lang]}”</div>
            <p className="lv-desc">{level.description[lang]}</p>
            <div className="lv-progress">
              <div className="lv-progress-bar">
                <div className="lv-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="lv-progress-label">
                {p.mastered}/{p.mustKnowTotal} {sv ? 'bemästrade' : 'mastered'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="level-body">
        <section className="tips-section">
          <div className="section-heading">
            <h2>{S.mustKnow[lang]}</h2>
            <span className="tag">{String(mustKnows.length).padStart(2, '0')} {sv ? 'kärnkompetenser' : 'core skills'}</span>
          </div>
          <div>
            {mustKnows.map((tip, i) => (
              <TipMustKnow
                key={tip.id}
                tip={tip}
                idx={i + 1}
                lang={lang}
                levelColor={`var(--l${level.id})`}
                levelColorSoft={`var(--l${level.id}-soft)`}
                levelColorDeep={`var(--l${level.id}-deep)`}
                progress={progress}
                updateProgress={updateProgress}
                clearProgress={clearProgress}
              />
            ))}
          </div>
        </section>

        {niceToHaves.length > 0 && (
          <section className="tips-section">
            <div className="section-heading">
              <h2>{S.niceToHave[lang]}</h2>
              <span className="tag">{String(niceToHaves.length).padStart(2, '0')} {sv ? 'fördjupningar' : 'go deeper'}</span>
            </div>
            <div className="nice-grid">
              {niceToHaves.map((tip, i) => (
                <TipNice
                  key={tip.id}
                  tip={tip}
                  idx={i + 1}
                  lang={lang}
                  levelColor={`var(--l${level.id})`}
                  levelColorSoft={`var(--l${level.id}-soft)`}
                  levelColorDeep={`var(--l${level.id}-deep)`}
                  progress={progress}
                  updateProgress={updateProgress}
                  clearProgress={clearProgress}
                />
              ))}
            </div>
          </section>
        )}

        {level.transition && (
          <Rise>
            <div className="transition-card">
              <div className="t-eyebrow">{S.whenYouReReady[lang]} →</div>
              <p className="t-quote">“{level.transition[lang]}”</p>
            </div>
          </Rise>
        )}

        <nav className="pager">
          {level.id > 1 ? (
            <button className="pager-btn" onClick={() => onGoLevel(level.id - 1)}>
              <span className="p-eyebrow">← {S.prev[lang]} · {S.level[lang]} {level.id - 1}</span>
              <span className="p-title">{LEVELS[level.id - 2].title[lang]}</span>
            </button>
          ) : <span />}
          {level.id < 6 ? (
            <button className="pager-btn right" onClick={() => onGoLevel(level.id + 1)}>
              <span className="p-eyebrow">{S.next[lang]} · {S.level[lang]} {level.id + 1} →</span>
              <span className="p-title">{LEVELS[level.id].title[lang]}</span>
            </button>
          ) : <span />}
        </nav>
      </div>
    </div>
  );
}
