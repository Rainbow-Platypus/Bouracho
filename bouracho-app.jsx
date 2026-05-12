// Bouracho — app shell (iPhone-ready)
// Strips the prototype's iOS-simulator wrapper and tweaks panel.
// Drives the layout from the real viewport (100dvh + safe-area-inset-*).
// Persists players + settings to localStorage so a session survives reload.

// ───────── localStorage-backed state ─────────
function usePersistedState(key, initial) {
  const [v, setV] = React.useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  React.useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key, v]);
  return [v, setV];
}

function App() {
  // Persisted across sessions
  const [players, setPlayers]   = usePersistedState('bouracho.players', DEFAULT_PLAYERS);
  const [settings, setSettings] = usePersistedState('bouracho.settings', {
    partyMode: true, sound: true, duo: false, dark: false,
  });

  // Ephemeral session state
  const [screen, setScreen] = React.useState('home');
  const [history, setHistory] = React.useState([]);
  const [selectedModes, setSelectedModes] = React.useState(['av', 'tp', 'db']);
  const [selectedCats, setSelectedCats]   = React.useState(['amour', 'amitie', 'ambition']);
  const [intensity, setIntensity] = React.useState(1);
  const [gageScreen, setGageScreen] = React.useState(null);
  const [floatingTimer, setFloatingTimer] = React.useState(null);

  // Locked design choices (were tweakable in the prototype)
  const accent       = '#E85D3C';
  const dark         = settings.dark;
  const homeVariant  = 'stack';
  const modesVariant = 'list';
  const gameVariant  = 'auto';

  // ───────── navigation ─────────
  const back = () => {
    setHistory(h => {
      if (!h.length) return h;
      setScreen(h[h.length - 1]);
      return h.slice(0, -1);
    });
  };
  const goSmart = (s) => {
    if (s === 'home' && history.length) return back();
    setHistory(h => [...h, screen]);
    setScreen(s);
  };

  // ───────── gage flow ─────────
  const openGage = () => {
    const g = GAGES[Math.floor(Math.random() * GAGES.length)];
    setGageScreen({ ...g, timer: null });
    setHistory(h => [...h, 'game']);
    setScreen('gage');
  };
  const closeGage = () => { setGageScreen(null); back(); };
  const startTimer = (gage) => {
    const dur = gage.dur;
    setFloatingTimer({ duration: dur, endTime: Date.now() + dur * 1000, gageText: gage.text });
    setGageScreen(null);
    back();
  };

  // Auto-clear the floating timer 30s after it hits zero
  React.useEffect(() => {
    if (!floatingTimer) return;
    const ms = floatingTimer.endTime - Date.now() + 30_000;
    const to = setTimeout(() => setFloatingTimer(null), Math.max(0, ms));
    return () => clearTimeout(to);
  }, [floatingTimer]);

  // ───────── screen routing ─────────
  let screenEl = null;
  const common = { dark, accent };
  if (screen === 'home') {
    screenEl = <HomeScreen {...common} go={goSmart} variant={homeVariant} lastSession={true}/>;
  } else if (screen === 'modes') {
    screenEl = <ModesScreen {...common} go={goSmart} variant={modesVariant}
      selectedModes={selectedModes} setSelectedModes={setSelectedModes}/>;
  } else if (screen === 'players') {
    screenEl = <PlayersScreen {...common} go={goSmart} players={players} setPlayers={setPlayers}/>;
  } else if (screen === 'categories') {
    screenEl = <CategoriesScreen {...common} go={goSmart}
      selectedCats={selectedCats} setSelectedCats={setSelectedCats}
      intensity={intensity} setIntensity={setIntensity}/>;
  } else if (screen === 'game') {
    screenEl = <GameScreen {...common} go={goSmart}
      players={players} selectedModes={selectedModes}
      gameVariant={gameVariant}
      openGage={openGage}
      floatingTimer={floatingTimer}/>;
  } else if (screen === 'gage') {
    screenEl = <GageScreen {...common} go={goSmart}
      gage={gageScreen || { text: '', dur: 120 }}
      startTimer={startTimer} closeGage={closeGage}/>;
  } else if (screen === 'settings') {
    screenEl = <SettingsScreen {...common} go={goSmart} settings={settings}
      setSettings={(updater) => setSettings(s => typeof updater === 'function' ? updater(s) : updater)}/>;
  }

  // Party-mode dim overlay (gentle vignette during game / gage if enabled)
  const dim = settings.partyMode && (screen === 'game' || screen === 'gage');

  return (
    <div style={{
      position: 'relative',
      width: '100%', height: '100dvh',
      background: dark ? '#1B1815' : '#FAF7F0',
      color: dark ? '#F5F0E6' : '#1A1A1A',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif',
      filter: dim ? 'brightness(0.92)' : 'none',
      transition: 'filter 0.4s',
    }}>
      {screenEl}
      {dim && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          boxShadow: 'inset 0 0 120px 20px rgba(0,0,0,0.35)',
        }}/>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
