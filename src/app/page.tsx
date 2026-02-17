'use client';

import { AppProvider, useApp } from './context/AppContext';
import { RSVPReader } from './components/RSVPReader';
import { HistoryMode } from './components/HistoryMode';
import { translations } from './utils/rsvp';

function AppContent() {
  const { mode, setMode, settings } = useApp();
  const t = translations[settings.language];

  return (
    <div className={`app ${settings.theme}`}>
      <header>
        <div className="mode-toggle">
          <button
            className={mode === 'rsvp' ? 'active' : ''}
            onClick={() => setMode('rsvp')}
          >
            {t.rsvpMode}
          </button>
          <button
            className={mode === 'history' ? 'active' : ''}
            onClick={() => setMode('history')}
          >
            {t.historyMode}
          </button>
        </div>
        <button className="settings-btn">⚙️</button>
      </header>

      <main>
        {mode === 'history' ? <HistoryMode /> : <RSVPReader />}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
