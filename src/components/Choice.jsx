import { useState } from 'react';
import { STR } from '../data/levels';

export default function Choice({ demo, lang }) {
  const [picked, setPicked] = useState(null);
  const S = STR;
  const options = demo.options || [];
  const answered = picked !== null;
  const gotItRight = answered && options[picked]?.correct;

  return (
    <div className="choice">
      <div className="choice-q">{demo.q[lang]}</div>
      <div className="choice-options" role="group">
        {options.map((o, i) => {
          const isPicked = picked === i;
          let cls = 'choice-opt';
          if (answered) {
            if (o.correct) cls += ' correct';
            else if (isPicked) cls += ' wrong';
            else cls += ' dim';
          }
          let mark = String.fromCharCode(65 + i);
          if (answered && o.correct) mark = '✓';
          else if (answered && isPicked) mark = '✕';
          return (
            <button
              key={i}
              type="button"
              className={cls}
              onClick={() => !answered && setPicked(i)}
              disabled={answered}
            >
              <span className="choice-mark" aria-hidden="true">{mark}</span>
              <span className="choice-text">{o.text[lang]}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="choice-explain" aria-live="polite">
          <span className="choice-verdict">
            {gotItRight ? S.choiceCorrect[lang] : S.choiceWrong[lang]}
          </span>
          {demo.explanation?.[lang]}
          <button type="button" className="choice-retry" onClick={() => setPicked(null)}>
            {S.choiceRetry[lang]}
          </button>
        </div>
      )}
    </div>
  );
}
