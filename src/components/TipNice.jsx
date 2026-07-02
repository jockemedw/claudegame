import { useState } from 'react';
import { STR } from '../data/levels';
import Sandbox from './Sandbox';
import Reveal from './Reveal';
import Choice from './Choice';

export default function TipNice({
  tip, idx, lang,
  levelColor, levelColorSoft, levelColorDeep,
  progress, updateProgress, clearProgress,
}) {
  const [open, setOpen] = useState(false);
  const S = STR;
  const status = progress[tip.id]?.status || 'none';

  function setStatus(s) {
    if (status === s) clearProgress(tip.id);
    else updateProgress(tip.id, { status: s });
  }

  return (
    <div
      className={`nice-card${open ? ' open' : ''}`}
      style={{ '--lv-color': levelColor, '--lv-soft': levelColorSoft, '--lv-deep': levelColorDeep }}
    >
      <button className="nice-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>
          <span className={`nice-title${status === 'mastered' ? ' nice-done' : ''}`} style={{ display: 'block' }}>
            {status === 'mastered' && <span style={{ color: levelColor, textDecoration: 'none', display: 'inline-block', marginRight: 7 }}>✓</span>}
            {tip.title[lang]}
          </span>
          <span className="nice-summary" style={{ display: 'block' }}>{tip.summary[lang]}</span>
        </span>
        <span className="nice-toggle" aria-hidden="true">+</span>
      </button>
      <div className="nice-body">
        <div className="nice-body-clip">
          <div className="nice-inner">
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
  );
}
