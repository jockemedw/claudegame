import { useState, useEffect, useRef } from 'react';
import { LEVELS, STR } from './data/levels';
import useProgress from './hooks/useProgress';
import Gawd from './components/Gawd';
import Rail from './components/Rail';
import Home from './pages/Home';
import LevelView from './pages/LevelView';
import Journey from './pages/Journey';

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('cg.lang') || 'en'; } catch { return 'en'; }
  });
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('cg.theme');
      if (saved) return saved;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch { return 'light'; }
  });
  const [view, setView] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cg.view') || '{"type":"home"}'); }
    catch { return { type: 'home' }; }
  });
  const [progress, updateProgress, clearProgress] = useProgress();
  const [clawdMessage, setClawdMessage] = useState(null);
  const [clawdMood, setClawdMood] = useState('idle');

  useEffect(() => { try { localStorage.setItem('cg.lang', lang); } catch {} }, [lang]);
  useEffect(() => { try { localStorage.setItem('cg.view', JSON.stringify(view)); } catch {} }, [view]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('cg.theme', theme); } catch {}
  }, [theme]);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo(0, 0);
  }, [view]);

  // Clawd reacts when a tip is newly mastered
  const lastProgressRef = useRef(progress);
  useEffect(() => {
    const S = STR;
    const prev = lastProgressRef.current;
    let newlyMastered = null;
    for (const id in progress) {
      if (progress[id]?.status === 'mastered' && prev[id]?.status !== 'mastered') {
        newlyMastered = id;
        break;
      }
    }
    if (newlyMastered) {
      const total = LEVELS.flatMap(l => l.tips.filter(t => t.type === 'must_know')).length;
      const mastered = LEVELS
        .flatMap(l => l.tips.filter(t => t.type === 'must_know'))
        .filter(t => progress[t.id]?.status === 'mastered').length;
      let msg = S.clawdMastered[lang];
      if (mastered === total) msg = S.clawdAllDone[lang];
      else if (mastered === Math.floor(total / 2)) msg = S.clawdHalfway[lang];
      setClawdMood('talking');
      setClawdMessage(msg);
      const t = setTimeout(() => { setClawdMessage(null); setClawdMood('idle'); }, 3200);
      return () => clearTimeout(t);
    }
    lastProgressRef.current = progress;
  }, [progress, lang]);

  function progressFor(levelId) {
    const lv = LEVELS.find(l => l.id === levelId);
    const mk = lv.tips.filter(t => t.type === 'must_know');
    const mastered = mk.filter(t => progress[t.id]?.status === 'mastered').length;
    return { mastered, mustKnowTotal: mk.length };
  }

  const S = STR;
  const goHome = () => setView({ type: 'home' });
  const goLevel = (id) => setView({ type: 'level', id });
  const goJourney = () => setView({ type: 'journey' });
  const currentLevel = view.type === 'level' ? view.id : null;

  return (
    <div className="app">
      <div className="spectrum-edge" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <TopBar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} view={view} goHome={goHome} goJourney={goJourney} />

      {view.type === 'level' && (
        <Rail currentLevel={currentLevel} onPick={goLevel} lang={lang} progressFor={progressFor} />
      )}

      <main className="main">
        {view.type === 'home' && (
          <Home lang={lang} onStart={() => goLevel(1)} onJourney={goJourney} onPickLevel={goLevel} progressFor={progressFor} />
        )}
        {view.type === 'level' && (
          <LevelView
            level={LEVELS.find(l => l.id === view.id) || LEVELS[0]}
            lang={lang}
            progress={progress}
            updateProgress={updateProgress}
            clearProgress={clearProgress}
            onGoLevel={goLevel}
            progressFor={progressFor}
          />
        )}
        {view.type === 'journey' && (
          <Journey lang={lang} progress={progress} onGoLevel={goLevel} />
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="foot-brand">{S.brand[lang]}</span>
          <span className="foot-note">
            <span className="spark">✦</span>{' '}
            {lang === 'sv' ? 'Sex nivåer · framsteg sparas lokalt' : 'Six levels · progress saved locally'}
          </span>
        </div>
      </footer>

      {view.type === 'level' && (
        <div className="clawd-float">
          <Gawd
            size={84}
            mood={clawdMood}
            message={clawdMessage}
            onClick={() => {
              const msgs = [S.clawdHello[lang], S.clawdLevel[lang]];
              setClawdMessage(msgs[Math.floor(Math.random() * msgs.length)]);
              setClawdMood('talking');
              setTimeout(() => { setClawdMessage(null); setClawdMood('idle'); }, 2800);
            }}
          />
        </div>
      )}
    </div>
  );
}

function TopBar({ lang, setLang, theme, setTheme, view, goHome, goJourney }) {
  const S = STR;
  const isDark = theme === 'dark';
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand" onClick={goHome} aria-label="Home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span className="brand-name">{S.brand[lang]}</span>
        </button>
        <nav className="top-nav">
          <button
            className={`nav-pill${view.type === 'home' || view.type === 'level' ? ' active' : ''}`}
            onClick={goHome}
          >
            {S.levels[lang]}
          </button>
          <button
            className={`nav-pill${view.type === 'journey' ? ' active' : ''}`}
            onClick={goJourney}
          >
            {S.journey[lang]}
          </button>
          <button
            className="icon-btn"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="8" cy="8" r="3" />
                <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.5 9.5A6 6 0 1 1 6.5 2.5a5 5 0 0 0 7 7Z" />
              </svg>
            )}
          </button>
          <div className="lang-switch" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'sv' ? 'active' : ''} onClick={() => setLang('sv')}>SV</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
