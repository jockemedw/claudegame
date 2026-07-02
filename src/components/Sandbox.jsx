import { useState } from 'react';
import { STR } from '../data/levels';

export default function Sandbox({ demo, lang }) {
  const beforePrompt = demo.before[lang];
  const afterPrompt = demo.after[lang];
  const S = STR;

  const hasResponses = Boolean(demo.responseBefore && demo.responseAfter);
  // 'idle' | 'loading' | 'revealed'
  const [phase, setPhase] = useState('idle');

  function ask() {
    if (phase === 'loading') return;
    setPhase('loading');
    setTimeout(() => setPhase('revealed'), 650);
  }

  function cellResponse(text) {
    if (!hasResponses) return <div className="sandbox-response empty">—</div>;
    if (phase === 'idle') return null;
    if (phase === 'revealed') {
      return <div className="sandbox-response">{text[lang]}</div>;
    }
    return (
      <div className="sandbox-response empty" aria-live="polite">
        <span className="spinner" aria-hidden="true" /> {S.asking[lang]}
      </div>
    );
  }

  return (
    <div className="sandbox">
      <div className="sandbox-head">
        <span className="label">{S.liveDemo[lang]}</span>
        <span className="meta">{S.side[lang]}</span>
      </div>
      <div className="sandbox-grid">
        <div className="sandbox-cell before">
          <span className="cell-tag"><span className="mini-dot" />{S.before[lang]}</span>
          <div className="sandbox-prompt">{beforePrompt}</div>
          {cellResponse(demo.responseBefore || { en: '', sv: '' })}
        </div>
        <div className="sandbox-cell after">
          <span className="cell-tag"><span className="mini-dot" />{S.after[lang]}</span>
          <div className="sandbox-prompt">{afterPrompt}</div>
          {cellResponse(demo.responseAfter || { en: '', sv: '' })}
        </div>
      </div>

      {hasResponses && (
        <div className="sandbox-foot">
          {phase === 'revealed' ? (
            <button type="button" className="btn ghost" onClick={() => setPhase('idle')}>
              {S.resetDemo[lang]}
            </button>
          ) : (
            <button
              type="button"
              className="btn sandbox-ask"
              onClick={ask}
              disabled={phase === 'loading'}
            >
              {phase === 'loading' ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  {S.asking[lang]}
                </>
              ) : (
                <>{S.ask[lang]} →</>
              )}
            </button>
          )}
          {phase === 'idle' && (
            <span className="sandbox-hint">{S.emptyResponse[lang]}</span>
          )}
        </div>
      )}
    </div>
  );
}
