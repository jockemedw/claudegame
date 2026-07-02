import { useState } from 'react';
import { STR } from '../data/levels';
import Sandbox from './Sandbox';
import Reveal from './Reveal';
import Choice from './Choice';

export default function TipMustKnow({
  tip, idx, lang,
  levelColor, levelColorSoft, levelColorDeep,
  progress, updateProgress, clearProgress,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const S = STR;
  const sv = lang === 'sv';
  const status = progress[tip.id]?.status || 'none';
  const stepsDone = progress[tip.id]?.steps || [];
  const stepCount = tip.steps?.length || 0;

  function setStatus(s) {
    if (status === s) clearProgress(tip.id);
    else updateProgress(tip.id, { status: s });
  }

  function toggleStep(i) {
    const next = [...stepsDone];
    next[i] = !next[i];
    const allDone = stepCount > 0 && next.slice(0, stepCount).filter(Boolean).length === stepCount;
    updateProgress(tip.id, {
      steps: next,
      status: allDone ? 'mastered' : (status === 'mastered' ? 'want_to_learn' : status),
    });
  }

  return (
    <article
      className={`tip${open ? ' open' : ''}`}
      style={{ '--lv-color': levelColor, '--lv-soft': levelColorSoft, '--lv-deep': levelColorDeep }}
    >
      <button className="tip-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="tip-num" aria-hidden="true">
          {status === 'mastered' ? <span className="tip-check-mark" style={{ color: levelColor }}>✓</span> : String(idx).padStart(2, '0')}
        </span>
        <span>
          <span className="tip-title" style={{ display: 'block' }}>{tip.title[lang]}</span>
          <span className="tip-summary" style={{ display: 'block' }}>{tip.summary[lang]}</span>
          <span className="tip-badges">
            {status === 'mastered' ? (
              <span className="badge b-mastered"><span className="b-dot" />{S.mastered[lang]}</span>
            ) : status === 'want_to_learn' ? (
              <span className="badge b-want"><span className="b-dot" />{S.wantToLearn[lang]}</span>
            ) : stepCount > 0 ? (
              <span className="badge"><span className="b-dot" />{stepCount} {sv ? 'steg' : 'steps'}</span>
            ) : null}
            {tip.demo && (
              <span className="badge b-demo"><span className="b-dot" />{S.tryItLive[lang]}</span>
            )}
          </span>
        </span>
        <span className="tip-toggle" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M6 1.5v9M1.5 6h9" />
          </svg>
        </span>
      </button>

      <div className="tip-body">
        <div className="tip-body-clip">
          <div className="tip-inner">
            <span aria-hidden="true" />
            <div className="tip-content">
              {stepCount > 0 && (
                <>
                  <div className="detail-label">{S.practiceSteps[lang]}</div>
                  <div className="steps">
                    {tip.steps.map((step, i) => (
                      <button key={i} className={`step${stepsDone[i] ? ' done' : ''}`} onClick={() => toggleStep(i)}>
                        <span className="step-check">
                          <svg viewBox="0 0 12 12" fill="none">
                            <path d="M 2 6 L 5 9 L 10 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span className="step-text">{step[lang]}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {tip.demo?.kind === 'before_after' && <Sandbox demo={tip.demo} lang={lang} />}
              {tip.demo?.kind === 'reveal' && <Reveal demo={tip.demo} lang={lang} />}
              {tip.demo?.kind === 'code' && <Reveal demo={tip.demo} lang={lang} isCode />}
              {tip.demo?.kind === 'choice' && <Choice demo={tip.demo} lang={lang} />}

              <div className="status-row">
                <span className="status-label">{S.status[lang]}</span>
                <button
                  className={`status-btn${status === 'want_to_learn' ? ' active want' : ''}`}
                  onClick={() => setStatus('want_to_learn')}
                >
                  <span className="dot" /> {S.wantToLearn[lang]}
                </button>
                <button
                  className={`status-btn${status === 'mastered' ? ' active mastered' : ''}`}
                  onClick={() => setStatus('mastered')}
                >
                  <span className="dot" /> {S.mastered[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
