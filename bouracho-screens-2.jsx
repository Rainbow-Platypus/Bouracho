// Bouracho — screens part 2
// Categories + Thermometer, Game, Gage, Settings

// ════════════════════════════════════════════════════════════
// CATEGORIES + INTENSITY (vertical thermometer, draggable)
// ════════════════════════════════════════════════════════════
function CategoriesScreen({ go, dark, accent, selectedCats, setSelectedCats, intensity, setIntensity }) {
  const t = useTokens(dark);
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);

  const level = INTENSITY_LEVELS[intensity];

  const onPointer = (e, end = false) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clientY = (e.touches?.[0]?.clientY) ?? e.clientY;
    let pct = 1 - (clientY - rect.top) / rect.height;
    pct = Math.max(0, Math.min(1, pct));
    const idx = Math.min(3, Math.floor(pct * 4));
    setIntensity(idx);
    if (end) setDragging(false);
  };

  const toggleCat = id => setSelectedCats(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      <TopBar dark={dark} onBack={()=>go('players')} title="Ambiance" sub="GLISSE POUR AJUSTER"/>

      {/* Top: category chips */}
      <div style={{ padding:'8px 16px 14px' }}>
        <Label dark={dark} style={{ marginBottom: 10, marginLeft: 4 }}>Catégories</Label>
        <div style={{ display:'flex', flexWrap:'wrap', gap: 7 }}>
          {CATEGORIES.map(c => (
            <Chip key={c.id} dark={dark} active={selectedCats.includes(c.id)} color={c.hue} onClick={()=>toggleCat(c.id)}>
              {c.label}{c.adult && <span style={{ fontSize: 10, fontFamily:'Inter, sans-serif', fontWeight: 600, marginLeft: 4, color: c.hue }}>18+</span>}
            </Chip>
          ))}
        </div>
      </div>

      {/* Center: Thermometer */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap: 28, padding:'10px 28px 0' }}>
        {/* Thermometer visual */}
        <div style={{ position:'relative', width: 80, height: 320 }}>
          {/* glass tube */}
          <div ref={trackRef}
            onPointerDown={e=>{ setDragging(true); onPointer(e); }}
            onPointerMove={e=>{ if(dragging) onPointer(e); }}
            onPointerUp={e=>onPointer(e, true)}
            onPointerLeave={e=>{ if(dragging) onPointer(e, true); }}
            style={{
              position:'absolute', left: 30, top: 0, width: 26, height: 280,
              borderRadius: 99, border: `1.5px solid ${t.ink}`,
              background: t.cardBg,
              boxShadow: t.softShadow,
              overflow:'hidden', cursor:'grab',
              touchAction: 'none',
            }}>
            {/* Fill */}
            <div style={{
              position:'absolute', bottom: 0, left: 0, right: 0,
              height: `${(intensity + 1) / 4 * 100}%`,
              background: `linear-gradient(to top, ${INTENSITY_LEVELS[0].color}, ${level.color})`,
              borderRadius: '0 0 99px 99px',
              transition: dragging ? 'none' : 'height 0.25s ease-out, background 0.25s',
            }}/>
          </div>
          {/* Bulb */}
          <div style={{
            position:'absolute', bottom: -12, left: 16, width: 54, height: 54,
            borderRadius: 99, border: `1.5px solid ${t.ink}`,
            background: level.color, boxShadow: t.softShadow,
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'#fff', fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:700,
            transition: dragging ? 'none' : 'background 0.25s',
          }}>{level.dot}</div>
          {/* Tick marks + labels on the right */}
          {INTENSITY_LEVELS.map((lv, i) => {
            const yPct = 1 - (i + 0.5) / 4;
            const active = i === intensity;
            return (
              <div key={lv.id} onClick={()=>setIntensity(i)} style={{
                position:'absolute', left: 60, top: `${yPct * 280 - 10}px`,
                display:'flex', alignItems:'center', gap: 8, cursor:'pointer',
                whiteSpace:'nowrap',
              }}>
                <div style={{ width: 12, height: 1.5, background: active ? lv.color : t.inkFaint }}/>
                <span style={{
                  fontFamily:'Caveat, cursive', fontSize: active ? 22 : 17,
                  fontWeight: active ? 600 : 500,
                  color: active ? lv.color : t.inkSoft,
                  transition: 'all 0.2s',
                }}>{lv.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Helper text */}
      <div style={{ padding: '0 24px 8px', textAlign:'center' }}>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 22, color: level.color, marginBottom: 2 }}>{level.label}</div>
        <div style={{ fontFamily:'Inter, sans-serif', fontSize: 12, color: t.inkSoft }}>{level.sub}</div>
      </div>

      <div style={{
        padding: '14px 20px calc(env(safe-area-inset-bottom, 0px) + 18px)',
        background: `linear-gradient(to top, ${t.paper} 70%, ${alpha(t.paper,0)})`,
      }}>
        <PrimaryCTA dark={dark} accent={accent} onClick={()=>go('game')} disabled={selectedCats.length===0}>
          Lancer la partie →
        </PrimaryCTA>
      </div>
    </PaperPage>
  );
}

// ════════════════════════════════════════════════════════════
// GAME — three layouts based on mode kind
// ════════════════════════════════════════════════════════════
function GameScreen({ go, dark, accent, players, selectedModes, gameVariant, openGage, floatingTimer }) {
  const t = useTokens(dark);
  const [turn, setTurn] = React.useState(0);
  const [animKey, setAnimKey] = React.useState(0);

  // Mélange Fisher-Yates de chaque pool de questions, une seule fois par session.
  // Ordre différent à chaque nouvelle partie → on tombe presque jamais sur la même question.
  const decksRef = React.useRef(null);
  if (decksRef.current === null) {
    decksRef.current = {};
    for (const m of Object.keys(QUESTIONS)) {
      decksRef.current[m] = shuffleArray(QUESTIONS[m] || []);
    }
  }
  const pick = (deckKey) => {
    const deck = decksRef.current[deckKey] || [];
    return deck[turn % Math.max(1, deck.length)];
  };

  // Pick the current mode (cycles selected modes per turn) — fallback to AV
  const activeModes = selectedModes.length ? selectedModes : ['av'];
  const modeId = activeModes[turn % activeModes.length];
  const mode = MODES.find(m => m.id === modeId);

  // Layout from mode kind, or override via gameVariant
  // gameVariant: 'auto' | 'card' | 'split' | 'debate'
  let layout = 'card';
  if (gameVariant === 'auto') {
    if (modeId === 'tp') layout = 'split';
    else if (modeId === 'db') layout = 'debate';
    else layout = 'card';
  } else { layout = gameVariant; }

  const player = players.filter(p=>p.name.trim())[turn % Math.max(1, players.filter(p=>p.name.trim()).length)] || { name:'—', color:accent };

  const next = () => { setTurn(x => x+1); setAnimKey(k => k+1); };

  // Sample content — chaque carte vient du deck mélangé du mode courant
  let body = null;
  if (layout === 'card') {
    const q = pick(modeId) || pick('av');
    body = <GameCardLayout key={animKey} dark={dark} accent={accent} mode={mode} player={player} q={q} onGage={openGage}/>;
  } else if (layout === 'split') {
    const q = pick('tp');
    body = <GameSplitLayout key={animKey} dark={dark} accent={accent} q={q}/>;
  } else {
    const q = pick('db');
    body = <GameDebateLayout key={animKey} dark={dark} accent={accent} players={players} q={q}/>;
  }

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      {/* Game top bar */}
      <div style={{ padding: '14px 16px 4px', display:'flex', alignItems:'center', gap: 10 }}>
        <button onClick={()=>go('home')} style={{ background:'transparent', border:'none', padding:6, color: t.ink, cursor:'pointer', lineHeight:0 }}>
          <svg width="18" height="18" viewBox="0 0 22 22"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
        </button>
        <div style={{ flex:1, height: 4, borderRadius: 99, background: t.inkFaint, overflow:'hidden' }}>
          <div style={{ width: `${((turn % 20) + 1) / 20 * 100}%`, height:'100%', background: mode.color, transition: 'width 0.3s' }}/>
        </div>
        <div style={{ fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft, fontVariantNumeric:'tabular-nums' }}>
          {(turn%20)+1}/20
        </div>
      </div>

      {/* Floating timer pill (when active) */}
      {floatingTimer && (
        <FloatingTimer timer={floatingTimer} onClick={openGage} dark={dark}/>
      )}

      {/* Mode banner */}
      <div style={{ padding: '6px 16px 0', display:'flex', alignItems:'center', justifyContent:'center', gap: 8 }}>
        <span style={{
          padding:'4px 12px', borderRadius:99,
          background: alpha(mode.color, 0.15), color: mode.color,
          fontFamily:'Caveat, cursive', fontSize: 18, fontWeight:600,
        }}>{mode.name}</span>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', padding:'10px 18px 0', minHeight: 0 }}>
        {body}
      </div>

      {/* Footer actions */}
      <div style={{ padding: '10px 18px calc(env(safe-area-inset-bottom, 0px) + 18px)', display:'flex', gap: 10 }}>
        <button onClick={next} style={{
          flex: 0, padding:'12px 18px', borderRadius: 99, background:'transparent', color: t.ink,
          border: `1.5px solid ${t.inkFaint}`,
          fontFamily:'Caveat, cursive', fontSize: 19, cursor:'pointer',
        }}>↻ passer</button>
        <button onClick={openGage} style={{
          flex: 0, padding:'12px 16px', borderRadius: 99, background:'transparent', color: D62246(dark),
          border:`1.5px solid ${D62246(dark)}`,
          fontFamily:'Caveat, cursive', fontSize: 19, cursor:'pointer',
        }}>gage</button>
        <button onClick={next} style={{
          flex: 1, padding:'14px 18px', borderRadius: 99,
          background: accent, color:'#fff', border:'none',
          fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:600, cursor:'pointer',
          boxShadow:`0 4px 0 ${shade(accent,-25)}, 0 8px 18px ${alpha(accent,0.35)}`,
        }}>répondu ✓</button>
      </div>
    </PaperPage>
  );
}
function D62246(dark){ return dark ? '#E85575' : '#D62246'; }

// ───── card layout ─────
function GameCardLayout({ dark, accent, mode, player, q }) {
  const t = useTokens(dark);
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', minHeight: 0 }}>
      <div style={{ textAlign:'center', marginBottom: 18 }}>
        <ColorDot color={player.color} size={26} style={{ marginBottom: 8 }}/>
        <H2 dark={dark} style={{ fontSize: 30, fontWeight:700 }}>{player.name}</H2>
      </div>
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', minHeight: 0 }}>
        <PaperCard dark={dark} style={{
          width:'100%', padding: 26, position:'relative',
          animation: 'draw-card 0.45s cubic-bezier(.2,.8,.3,1.1)',
        }}>
          <Tape color={alpha(mode.color, 0.4)} w={50} h={16} style={{ position:'absolute', top:-8, left: '50%', transform:'translateX(-50%) rotate(-3deg)' }}/>
          <div style={{ fontFamily:'Inter, sans-serif', fontSize: 9, letterSpacing: 1.6, color: t.inkSoft, marginBottom: 14 }}>
            {q.type ? q.type.toUpperCase() : 'QUESTION'} · {mode.name.toUpperCase()}
          </div>
          <div style={{ fontFamily:'Caveat, cursive', fontSize: 28, lineHeight: 1.2, color: t.ink, fontWeight: 500 }}>
            {q.text || q}
          </div>
          <div style={{ marginTop: 22, paddingTop: 14, borderTop: `1px dashed ${t.inkFaint}`, fontFamily:'Inter, sans-serif', fontSize: 10, letterSpacing: 1.4, color: t.inkSoft, textAlign:'right' }}>
            TAP POUR RÉVÉLER LA SUITE
          </div>
        </PaperCard>
      </div>
    </div>
  );
}

// ───── split A/B layout ─────
function GameSplitLayout({ dark, accent, q }) {
  const t = useTokens(dark);
  const [picked, setPicked] = React.useState(null);
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', minHeight: 0 }}>
      <div style={{ textAlign:'center', fontFamily:'Caveat, cursive', fontSize: 26, marginBottom: 14 }}>Tu préfères…</div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', gap: 14, minHeight:0 }}>
        {[{ k:'a', label:'A', color:'#3E8AC4' }, { k:'b', label:'B', color:'#E85D3C' }].map((side, i) => {
          const active = picked === side.k;
          return (
            <div key={side.k} onClick={()=>setPicked(side.k)} style={{
              flex: 1, padding: 20, borderRadius: 18, cursor:'pointer',
              background: active ? alpha(side.color, dark?0.22:0.12) : t.cardBg,
              border: `1.5px solid ${active ? side.color : t.inkFaint}`,
              boxShadow: t.softShadow,
              display:'flex', flexDirection:'column', justifyContent:'center',
              transition: 'all 0.2s',
              position:'relative',
            }}>
              <div style={{
                position:'absolute', top: 14, right: 16,
                width: 28, height: 28, borderRadius:99,
                background: side.color, color:'#fff',
                fontFamily:'Caveat, cursive', fontWeight:700, fontSize: 18,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>{side.label}</div>
              <div style={{ fontFamily:'Caveat, cursive', fontSize: 24, lineHeight: 1.2, fontWeight:500, paddingRight: 32 }}>
                {i === 0 ? q.a : q.b}
              </div>
              {active && (
                <div style={{ marginTop: 10, fontFamily:'Inter, sans-serif', fontSize: 10, letterSpacing: 1.4, color: side.color }}>
                  ✓ TON CHOIX
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign:'center', fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft, marginTop: 8 }}>
        Toi d'abord, puis on tourne autour de la table.
      </div>
    </div>
  );
}

// ───── debate 2 camps layout ─────
function GameDebateLayout({ dark, accent, players, q }) {
  const t = useTokens(dark);
  const real = players.filter(p=>p.name.trim());
  const blue = real.slice(0, Math.ceil(real.length/2));
  const red  = real.slice(Math.ceil(real.length/2));
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', minHeight: 0 }}>
      <div style={{ textAlign:'center', marginBottom: 12 }}>
        <Label dark={dark}>SUJET DE DÉBAT</Label>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 26, lineHeight: 1.15, marginTop: 8, padding: '0 12px' }}>
          {q.topic}
        </div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', gap: 12, minHeight: 0 }}>
        <CampCard dark={dark} side="pour" color="#3E8AC4" text={q.a} players={blue}/>
        <div style={{ textAlign:'center', fontFamily:'Caveat, cursive', fontSize: 18, color: t.inkSoft }}>VS</div>
        <CampCard dark={dark} side="contre" color="#D62246" text={q.b} players={red}/>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap: 6, marginTop: 8, fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft }}>
        <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.4"/><path d="M7 4 V7 L9 9" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/></svg>
        02:14 restantes
      </div>
    </div>
  );
}
function CampCard({ dark, side, color, text, players }) {
  const t = useTokens(dark);
  return (
    <div style={{
      flex:1, padding: 16, borderRadius: 16,
      background: t.cardBg, border: `1.5px solid ${color}`,
      boxShadow: t.softShadow, position:'relative',
    }}>
      <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 8 }}>
        <span style={{
          padding:'2px 10px', borderRadius:99, background: alpha(color, 0.16),
          color, fontFamily:'Caveat, cursive', fontWeight:600, fontSize: 16,
        }}>CAMP · {side.toUpperCase()}</span>
        <div style={{ display:'flex', gap: 3, marginLeft:'auto' }}>
          {players.map((p, i) => <ColorDot key={i} color={p.color} size={14}/>)}
        </div>
      </div>
      <div style={{ fontFamily:'Caveat, cursive', fontSize: 22, lineHeight: 1.2, color: t.ink }}>{text}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// GAGE — fullscreen with big timer
// ════════════════════════════════════════════════════════════
function GageScreen({ go, dark, accent, gage, startTimer, closeGage }) {
  const t = useTokens(dark);
  const [secondsLeft, setSecondsLeft] = React.useState(gage.timer ? gage.timer.duration : gage.dur);
  const ticking = !!gage.timer;

  React.useEffect(() => {
    if (!ticking) return;
    const i = setInterval(() => {
      const rem = Math.max(0, Math.round((gage.timer.endTime - Date.now()) / 1000));
      setSecondsLeft(rem);
    }, 250);
    return () => clearInterval(i);
  }, [ticking, gage]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2,'0');
  const ss = String(secondsLeft % 60).padStart(2,'0');

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      <div style={{ padding: '14px 16px 4px', display:'flex', alignItems:'center' }}>
        <button onClick={ticking ? () => go('game') : closeGage} style={{
          background:'transparent', border:'none', padding:6, color: t.ink, cursor:'pointer', lineHeight:0,
        }}>
          {ticking ? (
            <span style={{ fontFamily:'Caveat, cursive', fontSize: 20, color: t.ink }}>← retour au jeu</span>
          ) : (
            <svg width="18" height="18" viewBox="0 0 22 22"><path d="M3 3 L19 19 M19 3 L3 19" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
          )}
        </button>
        <div style={{ flex:1, textAlign:'center' }}>
          <span style={{
            padding:'4px 14px', borderRadius:99, background:'#D62246', color:'#fff',
            fontFamily:'Caveat, cursive', fontWeight:600, fontSize: 18,
          }}>GAGE</span>
        </div>
        <div style={{ width: 60, fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft, textAlign:'right' }}>
          {ticking ? 'EN COURS' : 'TOUR DE THÉO'}
        </div>
      </div>

      <div style={{ padding: '24px 28px 0', textAlign:'center' }}>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 28, lineHeight: 1.15, fontWeight: 500 }}>
          Théo, tu dois <span style={{ color:'#D62246', borderBottom:`2px solid #D62246`, paddingBottom: 2 }}>tenir une conversation</span> en chuchotant pendant…
        </div>
      </div>

      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column' }}>
        {/* Circular timer */}
        <div style={{ position:'relative', width: 220, height: 220 }}>
          <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform:'rotate(-90deg)' }}>
            <circle cx="110" cy="110" r="100" stroke={t.inkFaint} strokeWidth="3" fill="none"/>
            <circle cx="110" cy="110" r="100" stroke="#D62246" strokeWidth="4" fill="none"
              strokeDasharray={`${2 * Math.PI * 100}`}
              strokeDashoffset={`${2 * Math.PI * 100 * (1 - secondsLeft / (gage.timer ? gage.timer.duration : gage.dur))}`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.4s' }}
            />
          </svg>
          <div style={{ position:'absolute', inset: 0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
            <div style={{ fontFamily:'Caveat, cursive', fontSize: 56, fontWeight: 700, color: '#D62246', fontVariantNumeric:'tabular-nums', lineHeight: 1 }}>
              {mm}:{ss}
            </div>
            <div style={{ fontFamily:'Inter, sans-serif', fontSize: 11, letterSpacing: 1.4, color: t.inkSoft, marginTop: 8 }}>
              TEMPS RESTANT
            </div>
          </div>
        </div>
        <div style={{ marginTop: 30, display:'flex', alignItems:'center', gap: 8 }}>
          <ColorDot color="#5BA169" size={14}/>
          <div style={{ fontFamily:'Inter, sans-serif', fontSize: 12, color: t.inkSoft }}>Tu peux jouer en même temps</div>
        </div>
      </div>

      <div style={{ padding: '14px 18px calc(env(safe-area-inset-bottom, 0px) + 18px)', display:'flex', gap: 10 }}>
        {!ticking ? (
          <>
            <GhostBtn dark={dark} onClick={closeGage} style={{ flex: 0.6 }}>+30s</GhostBtn>
            <GhostBtn dark={dark} onClick={closeGage} style={{ flex: 1 }}>abandonner</GhostBtn>
            <button onClick={()=>startTimer(gage)} style={{
              flex: 1.4, padding:'14px 18px', borderRadius: 99,
              background:'#D62246', color:'#fff', border:'none',
              fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:600, cursor:'pointer',
              boxShadow:'0 4px 0 #921A30, 0 8px 18px rgba(214,34,70,0.4)',
            }}>relevé ✓</button>
          </>
        ) : (
          <>
            <GhostBtn dark={dark} onClick={closeGage} style={{ flex: 1 }}>abandonner</GhostBtn>
            <button onClick={closeGage} style={{
              flex: 1.6, padding:'14px 18px', borderRadius: 99,
              background:'#5BA169', color:'#fff', border:'none',
              fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:600, cursor:'pointer',
              boxShadow:'0 4px 0 #3F7A4D, 0 8px 18px rgba(91,161,105,0.35)',
            }}>relevé ✓</button>
          </>
        )}
      </div>
    </PaperPage>
  );
}

// ════════════════════════════════════════════════════════════
// FLOATING TIMER PILL — appears top-right during game
// ════════════════════════════════════════════════════════════
function FloatingTimer({ timer, onClick, dark }) {
  const t = useTokens(dark);
  const [sec, setSec] = React.useState(Math.max(0, Math.round((timer.endTime - Date.now())/1000)));
  React.useEffect(() => {
    const i = setInterval(() => {
      setSec(Math.max(0, Math.round((timer.endTime - Date.now())/1000)));
    }, 250);
    return () => clearInterval(i);
  }, [timer]);
  const mm = String(Math.floor(sec / 60)).padStart(2,'0');
  const ss = String(sec % 60).padStart(2,'0');
  const done = sec === 0;
  return (
    <div onClick={onClick} style={{
      position:'absolute', top: 'calc(env(safe-area-inset-top, 0px) + 50px)', right: 14, zIndex: 40,
      display:'flex', alignItems:'center', gap: 8,
      padding: '6px 14px 6px 8px', borderRadius: 99,
      background: done ? '#5BA169' : '#D62246',
      color:'#fff', cursor:'pointer',
      boxShadow:'0 8px 20px rgba(0,0,0,0.18)',
      animation: done ? 'pulse-ring 1s ease-out infinite' : 'fade-in 0.3s ease-out',
    }}>
      <div style={{
        width: 22, height: 22, borderRadius:99, background: 'rgba(255,255,255,0.22)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <svg width="12" height="12" viewBox="0 0 14 14"><path d="M7 1 V3 M11.5 2.5 L10 4 M13 7 H11 M5 1 H9" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none"/><circle cx="7" cy="8" r="5" stroke="#fff" strokeWidth="1.4" fill="none"/><path d="M7 5 V8 L9 9" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none"/></svg>
      </div>
      <div style={{ fontFamily:'Caveat, cursive', fontWeight:600, fontSize: 18, fontVariantNumeric:'tabular-nums' }}>
        {done ? 'TIME!' : `${mm}:${ss}`}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// SETTINGS — iOS-style list
// ════════════════════════════════════════════════════════════
function SettingsScreen({ go, dark, accent, settings, setSettings, openTweaks }) {
  const t = useTokens(dark);
  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  const Row = ({ icon, color, title, sub, right, onClick, isLast }) => (
    <div onClick={onClick} style={{
      display:'flex', alignItems:'center', gap: 12, padding:'12px 16px',
      cursor: onClick ? 'pointer' : 'default', position:'relative',
    }}>
      {icon && (
        <div style={{
          width: 30, height: 30, borderRadius: 8, background: color, color:'#fff',
          display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0,
        }}>{icon}</div>
      )}
      <div style={{ flex:1, minWidth: 0 }}>
        <div style={{ fontFamily:'Inter, sans-serif', fontSize: 15, color: t.ink }}>{title}</div>
        {sub && <div style={{ fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft, marginTop: 1 }}>{sub}</div>}
      </div>
      <div style={{ display:'flex', alignItems:'center', gap: 6, color: t.inkSoft }}>{right}</div>
      {!isLast && <div style={{ position:'absolute', bottom: 0, left: 58, right: 0, height: 0.5, background: t.rule }}/>}
    </div>
  );

  const Toggle = ({ on, onClick }) => (
    <button onClick={onClick} style={{
      width: 44, height: 26, borderRadius: 99, padding: 2, border:'none',
      background: on ? '#5BA169' : t.inkFaint, cursor:'pointer',
      transition: 'background 0.2s',
    }}>
      <div style={{
        width: 22, height: 22, borderRadius:99, background:'#fff',
        transform: `translateX(${on ? 18 : 0}px)`, transition:'transform 0.2s',
        boxShadow:'0 1px 2px rgba(0,0,0,0.15)',
      }}/>
    </button>
  );

  const Section = ({ header, children }) => (
    <div style={{ marginBottom: 22 }}>
      <Label dark={dark} style={{ padding:'0 20px 8px' }}>{header}</Label>
      <div style={{
        background: t.cardBg, borderRadius: 18, margin:'0 16px',
        overflow:'hidden', boxShadow: t.softShadow,
        border: `1px solid ${t.rule}`,
      }}>{children}</div>
    </div>
  );

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      <TopBar dark={dark} onBack={()=>go('home')} title="Paramètres"/>

      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', padding:'10px 0 24px' }}>

        <Section header="Pendant la partie">
          <Row icon="◑" color="#1A1A1A" title="Mode soirée" sub="Écran toujours allumé, dimmer auto" right={<Toggle on={settings.partyMode} onClick={()=>set('partyMode', !settings.partyMode)}/>}/>
          <Row icon="♪" color="#3E8AC4" title="Sons & vibrations" right={<Toggle on={settings.sound} onClick={()=>set('sound', !settings.sound)}/>}/>
          <Row icon="!" color="#E85D3C" title="Safe word" sub="Mot pour passer une question" right={<span style={{ fontFamily:'Caveat, cursive', fontSize: 18, color: accent }}>"pause"</span>}/>
          <Row icon="⏱" color="#D62246" title="Durée du gage" sub="Par défaut : 2 minutes" right={<span style={{ fontFamily:'Inter, sans-serif', fontSize: 13 }}>2:00</span>} isLast/>
        </Section>

        <Section header="Le paquet">
          <Row icon="✎" color="#9B6BD9" title="Mes questions perso" sub="12 questions" right="›"/>
          <Row icon="♥" color="#D62246" title="Mode duo" sub="Couple, rdv, soirée à 2" right={<Toggle on={settings.duo} onClick={()=>set('duo', !settings.duo)}/>}/>
          <Row icon="↻" color="#E8B23C" title="Réinitialiser le paquet" sub="Recharger toutes les cartes" right="›" isLast/>
        </Section>

        <Section header="Apparence">
          <Row icon="◐" color="#1A1A1A" title="Thème sombre" right={<Toggle on={dark} onClick={()=>set('dark', !dark)}/>} isLast/>
        </Section>

        <div style={{ textAlign:'center', padding:'10px 0', fontFamily:'Inter, sans-serif', fontSize:10, letterSpacing: 1.4, color: t.inkSoft }}>
          BOURACHO · v0.4 · 100% hors ligne
        </div>

      </div>
    </PaperPage>
  );
}

Object.assign(window, {
  CategoriesScreen, GameScreen, GageScreen, SettingsScreen, FloatingTimer,
});
