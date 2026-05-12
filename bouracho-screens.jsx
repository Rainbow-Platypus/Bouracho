// Bouracho — screens
// Home, Modes, Players, Categories+Thermo, Game, Gage, Settings

// ════════════════════════════════════════════════════════════
// HOME — card stack metaphor
// ════════════════════════════════════════════════════════════
function HomeScreen({ go, dark, accent, variant, lastSession }) {
  const t = useTokens(dark);
  // variant: 'stack' | 'spotlight' | 'minimal'
  return (
    <PaperPage dark={dark} style={{ display:'flex', flexDirection:'column', height:'100%', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 16px)' }}>
      {/* Header */}
      <div style={{ padding: '20px 24px 0', textAlign:'center' }}>
        <H1 dark={dark} style={{ fontSize: 56, lineHeight: 0.9 }}>Bouracho</H1>
        <div style={{ fontFamily:'Inter, sans-serif', fontSize:10, letterSpacing: 2.2, color: t.inkSoft, marginTop: 8 }}>
          JEU DE SOIRÉE · HORS LIGNE
        </div>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 22, color: accent, marginTop: 14 }}>
          en parle de quoi ce soir ?
        </div>
      </div>

      {/* Center visual — depends on variant */}
      <div style={{ flex: 1, display:'flex', alignItems:'center', justifyContent:'center', padding: '20px 30px' }}>
        {variant === 'stack' && <HomeStack dark={dark} accent={accent} />}
        {variant === 'spotlight' && <HomeSpotlight dark={dark} accent={accent} />}
        {variant === 'minimal' && <HomeMinimal dark={dark} accent={accent} />}
      </div>

      {/* Last session row */}
      {lastSession && (
        <div style={{ padding: '0 24px 12px' }}>
          <PaperCard dark={dark} border={false} style={{ padding: '12px 16px', display:'flex', alignItems:'center', gap:12, boxShadow: t.softShadow }}>
            <div style={{ width:36, height:36, borderRadius:12, background: alpha(accent, 0.12), display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 1 L11 7 L17 7 L12 11 L14 17 L9 13 L4 17 L6 11 L1 7 L7 7 Z" fill="none" stroke={accent} strokeWidth="1.4"/></svg>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'Caveat, cursive', fontSize:20, fontWeight:600 }}>Vendredi soir</div>
              <div style={{ fontFamily:'Inter, sans-serif', fontSize:11, color: t.inkSoft }}>6 joueurs · tour 14 · en pause</div>
            </div>
            <button onClick={()=>go('game')} style={{
              fontFamily:'Caveat, cursive', fontSize:18, color: accent,
              background:'transparent', border:'none', cursor:'pointer',
            }}>reprendre →</button>
          </PaperCard>
        </div>
      )}

      {/* Primary CTA */}
      <div style={{ padding: '4px 24px 18px' }}>
        <PrimaryCTA accent={accent} dark={dark} onClick={()=>go('modes')}>
          Nouvelle partie →
        </PrimaryCTA>
        <div style={{ display:'flex', gap:8, justifyContent:'center', marginTop: 14 }}>
          <GhostBtn dark={dark} onClick={()=>go('settings')}>Mes questions</GhostBtn>
          <GhostBtn dark={dark} onClick={()=>go('settings')}>Règles</GhostBtn>
        </div>
      </div>

      {/* Footer ticker */}
      <div style={{ textAlign:'center', padding: '6px 0 30px', fontFamily:'Inter, sans-serif', fontSize:10, letterSpacing:1.4, color: t.inkSoft }}>
        100% HORS LIGNE · 18+
      </div>
    </PaperPage>
  );
}

function HomeStack({ dark, accent }) {
  const t = useTokens(dark);
  // 3 paper cards stacked, slight rotations, tiny color dots
  return (
    <div style={{ position:'relative', width: 220, height: 280 }}>
      {[{r:-9, dx:-12, dy:8, z:1, op:0.55}, {r:5, dx:8, dy:0, z:2, op:0.8}, {r:-2, dx:0, dy:-6, z:3, op:1}].map((c, i) => (
        <div key={i} style={{
          position:'absolute', top:0, left:0,
          width: '100%', height:'100%',
          transform: `translate(${c.dx}px, ${c.dy}px) rotate(${c.r}deg)`,
          background: t.cardBg, borderRadius: 16,
          border: `1.5px solid ${t.ink}`,
          boxShadow: t.shadow,
          opacity: c.op,
          zIndex: c.z,
          padding: 20,
        }}>
          {i === 2 && (
            <>
              <div style={{ display:'flex', gap: 6, marginBottom: 18 }}>
                <ColorDot color="#E85D3C" size={14}/>
                <ColorDot color="#3E8AC4" size={14}/>
                <ColorDot color="#5BA169" size={14}/>
              </div>
              <Squiggle color={accent} w={60} />
              <div style={{ fontFamily:'Caveat, cursive', fontSize: 18, marginTop: 14, lineHeight: 1.15, color: t.ink }}>
                Tu as déjà menti pour éviter un rdv ?
              </div>
              <div style={{ position:'absolute', bottom: 16, left: 20, fontFamily:'Inter, sans-serif', fontSize: 9, letterSpacing: 1.4, color: t.inkSoft }}>
                ACTION · VÉRITÉ
              </div>
              <div style={{ position:'absolute', top: 14, right: 18, fontFamily:'Caveat, cursive', fontSize: 14, color: accent }}>★</div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function HomeSpotlight({ dark, accent }) {
  const t = useTokens(dark);
  return (
    <div style={{ position:'relative', width: 240, height: 280, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{
        width: 200, height: 240, borderRadius: 18,
        background: t.cardBg, border:`1.5px solid ${t.ink}`,
        boxShadow: t.shadow,
        animation: 'tilt-idle 4s ease-in-out infinite',
        padding: 22, display:'flex', flexDirection:'column',
      }}>
        <div style={{ fontFamily:'Inter, sans-serif', fontSize:9, letterSpacing:1.4, color: t.inkSoft }}>CARTE DU JOUR</div>
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center' }}>
          <div style={{ fontFamily:'Caveat, cursive', fontSize: 28, lineHeight: 1.1, color: t.ink }}>
            Pioche une carte pour commencer
          </div>
        </div>
        <div style={{ display:'flex', justifyContent:'center', gap:8 }}>
          <span style={{ width:6, height:6, borderRadius:99, background: accent }}/>
          <span style={{ width:6, height:6, borderRadius:99, background: t.inkFaint }}/>
          <span style={{ width:6, height:6, borderRadius:99, background: t.inkFaint }}/>
        </div>
      </div>
    </div>
  );
}

function HomeMinimal({ dark, accent }) {
  const t = useTokens(dark);
  return (
    <div style={{ textAlign:'center' }}>
      <div style={{
        width: 100, height: 100, borderRadius: 99,
        border: `2px solid ${t.ink}`, margin:'0 auto',
        display:'flex', alignItems:'center', justifyContent:'center',
        position:'relative',
      }}>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 52, color: accent, fontWeight:700, marginTop:-4 }}>B</div>
        <div style={{ position:'absolute', top:-8, right:-4 }}><StarDoodle color={accent} size={18}/></div>
      </div>
      <div style={{ fontFamily:'Caveat, cursive', fontSize: 22, marginTop: 28, color: t.inkSoft }}>
        Prêt·e à te livrer ?
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// MODES — choice between list (A) and carrousel (C)
// ════════════════════════════════════════════════════════════
function ModesScreen({ go, dark, accent, variant, selectedModes, setSelectedModes }) {
  const t = useTokens(dark);
  // variant: 'list' | 'carrousel'
  const [focus, setFocus] = React.useState(0); // for carrousel

  const toggle = (id) => {
    setSelectedModes(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);
  };

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      <TopBar dark={dark} onBack={()=>go('home')} title="Quel jeu ?" sub={variant==='list' ? '7 MODES · CHOISIS-EN PLUSIEURS' : `${focus+1} / ${MODES.length}`}/>

      {variant === 'list' ? (
        <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', padding: '6px 16px 110px' }}>
          {MODES.map((m) => {
            const checked = selectedModes.includes(m.id);
            return (
              <div key={m.id} onClick={()=>toggle(m.id)} style={{
                display:'flex', alignItems:'center', gap: 14,
                padding: '14px 14px', marginBottom: 8,
                borderRadius: 16, cursor:'pointer',
                background: checked ? alpha(m.color, dark ? 0.18 : 0.10) : t.cardBg,
                border: `1.5px solid ${checked ? m.color : t.inkFaint}`,
                boxShadow: t.softShadow,
                transition: 'all 0.15s',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: alpha(m.color, 0.18),
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:700, color: m.color,
                  border: `1.5px solid ${m.color}`,
                }}>{m.abbr}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:'Caveat, cursive', fontSize: 22, fontWeight:600 }}>{m.name}</div>
                  <div style={{ fontFamily:'Inter, sans-serif', fontSize: 12, color: t.inkSoft, marginTop: 2 }}>{m.sub}</div>
                </div>
                <div style={{ fontFamily:'Inter, sans-serif', fontSize: 10, letterSpacing: 1, color: t.inkSoft, marginRight: 4 }}>{m.tag}</div>
                <div style={{
                  width: 22, height: 22, borderRadius: 7,
                  border: `1.5px solid ${checked ? m.color : t.inkFaint}`,
                  background: checked ? m.color : 'transparent',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {checked && (
                    <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6 L5 9 L10 3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <ModesCarrousel dark={dark} accent={accent} focus={focus} setFocus={setFocus} toggle={toggle} selectedModes={selectedModes}/>
      )}

      {/* Bottom CTA */}
      <div style={{
        position:'absolute', bottom: 0, left:0, right:0,
        padding: '14px 20px calc(env(safe-area-inset-bottom, 0px) + 18px)',
        background: `linear-gradient(to top, ${t.paper} 70%, ${alpha(t.paper,0)})`,
      }}>
        <PrimaryCTA dark={dark} accent={accent} onClick={()=>go('players')} disabled={selectedModes.length===0}>
          {selectedModes.length === 0 ? 'Choisis un mode' : `${selectedModes.length} mode${selectedModes.length>1?'s':''} · Suivant →`}
        </PrimaryCTA>
      </div>
    </PaperPage>
  );
}

function ModesCarrousel({ dark, accent, focus, setFocus, toggle, selectedModes }) {
  const t = useTokens(dark);
  const m = MODES[focus];
  const checked = selectedModes.includes(m.id);
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', padding:'0 24px 100px' }}>
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
        {/* prev card peek */}
        <div style={{ position:'absolute', left:-20, top:'50%', transform:'translateY(-50%) rotate(-4deg)', opacity:0.4, pointerEvents:'none' }}>
          <PaperCard dark={dark} style={{ width: 70, height: 240 }}/>
        </div>
        <div style={{ position:'absolute', right:-20, top:'50%', transform:'translateY(-50%) rotate(4deg)', opacity:0.4, pointerEvents:'none' }}>
          <PaperCard dark={dark} style={{ width: 70, height: 240 }}/>
        </div>
        <PaperCard dark={dark} style={{
          width: 230, height: 290, padding: 22,
          display:'flex', flexDirection:'column', justifyContent:'space-between',
          animation: 'fade-in 0.25s ease-out',
        }} key={focus}>
          <div>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: alpha(m.color, 0.18), color: m.color,
              border:`1.5px solid ${m.color}`,
              fontFamily:'Caveat, cursive', fontSize: 24, fontWeight:700,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>{m.abbr}</div>
            <div style={{ marginTop: 18 }}>
              <div style={{ fontFamily:'Caveat, cursive', fontSize: 30, lineHeight: 1, fontWeight:600 }}>{m.name}</div>
              <Squiggle color={m.color} w={70} style={{ marginTop: 6 }}/>
            </div>
            <div style={{ fontFamily:'Inter, sans-serif', fontSize: 12, color: t.inkSoft, marginTop: 18, lineHeight: 1.5 }}>{m.sub}</div>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
            <div style={{ fontFamily:'Inter, sans-serif', fontSize: 9, letterSpacing: 1.5, color: t.inkSoft }}>{m.tag.toUpperCase()}</div>
            <button onClick={()=>toggle(m.id)} style={{
              padding:'6px 12px', borderRadius: 99, border:'none',
              background: checked ? m.color : t.ink,
              color: '#fff', fontFamily:'Caveat, cursive', fontSize: 16, fontWeight:500,
              cursor:'pointer',
            }}>{checked ? '✓ ajouté' : '+ ajouter'}</button>
          </div>
        </PaperCard>
      </div>
      {/* dots + nav */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap: 16, marginTop: 8 }}>
        <button onClick={()=>setFocus(f => (f - 1 + MODES.length) % MODES.length)} style={{ background:'transparent', border:'none', color: t.ink, cursor:'pointer', padding:8 }}>
          <svg width="20" height="20" viewBox="0 0 20 20"><path d="M13 3 L6 10 L13 17" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div style={{ display:'flex', gap:6 }}>
          {MODES.map((_, i) => (
            <span key={i} onClick={()=>setFocus(i)} style={{ width: i===focus ? 18:6, height:6, borderRadius:99, background: i===focus ? accent : t.inkFaint, cursor:'pointer', transition:'all 0.2s' }}/>
          ))}
        </div>
        <button onClick={()=>setFocus(f => (f + 1) % MODES.length)} style={{ background:'transparent', border:'none', color: t.ink, cursor:'pointer', padding:8 }}>
          <svg width="20" height="20" viewBox="0 0 20 20"><path d="M7 3 L14 10 L7 17" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// PLAYERS — editable list with color dot + popover
// ════════════════════════════════════════════════════════════
function PlayersScreen({ go, dark, accent, players, setPlayers }) {
  const t = useTokens(dark);
  const [pickerOpen, setPickerOpen] = React.useState(null); // index or null

  const update = (i, p) => setPlayers(ps => ps.map((x, idx) => idx===i ? { ...x, ...p } : x));
  const remove = (i) => setPlayers(ps => ps.filter((_, idx) => idx!==i));
  const add = () => {
    const used = new Set(players.map(p=>p.color));
    const free = PLAYER_PALETTE.find(c => !used.has(c)) || PLAYER_PALETTE[players.length % PLAYER_PALETTE.length];
    setPlayers(ps => [...ps, { name: '', color: free }]);
  };

  return (
    <PaperPage dark={dark} style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)', display:'flex', flexDirection:'column', height:'100%' }}>
      <TopBar dark={dark} onBack={()=>go('modes')} title="Qui joue ?" sub={`${players.length} JOUEURS · MIN. 3`}/>

      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', padding:'8px 16px 110px' }}>
        {players.map((p, i) => (
          <div key={i} style={{
            display:'flex', alignItems:'center', gap: 14,
            padding: '12px 14px', marginBottom: 8,
            background: t.cardBg, border: `1.5px solid ${t.inkFaint}`,
            borderRadius: 14, boxShadow: t.softShadow,
          }}>
            <ColorDot color={p.color} size={26} onClick={()=>setPickerOpen(i)} ring/>
            <input
              value={p.name}
              onChange={e => update(i, { name: e.target.value })}
              placeholder="prénom…"
              style={{
                flex:1, background:'transparent', border:'none', outline:'none',
                fontFamily:'Caveat, cursive', fontSize: 24, fontWeight: 500, color: t.ink,
              }}
            />
            <button onClick={()=>remove(i)} style={{ background:'transparent', border:'none', cursor:'pointer', color: t.inkSoft, padding:4 }}>
              <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            </button>
          </div>
        ))}
        <button onClick={add} style={{
          display:'flex', alignItems:'center', gap: 12, width:'100%',
          padding: '12px 14px', borderRadius: 14,
          background:'transparent', border: `1.5px dashed ${t.inkFaint}`,
          color: t.inkSoft, cursor:'pointer',
        }}>
          <div style={{
            width: 26, height: 26, borderRadius:99,
            border:`1.5px dashed ${t.inkFaint}`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'Caveat, cursive', fontSize: 22, color: t.inkSoft,
          }}>+</div>
          <span style={{ fontFamily:'Caveat, cursive', fontSize: 22 }}>ajouter un prénom…</span>
        </button>
      </div>

      <div style={{
        position:'absolute', bottom:0, left:0, right:0, padding:'14px 20px calc(env(safe-area-inset-bottom, 0px) + 18px)',
        background: `linear-gradient(to top, ${t.paper} 70%, ${alpha(t.paper,0)})`,
      }}>
        <PrimaryCTA dark={dark} accent={accent} onClick={()=>go('categories')} disabled={players.filter(p=>p.name.trim()).length < 3}>
          Suivant →
        </PrimaryCTA>
      </div>

      {/* Color picker bottom sheet */}
      <BottomSheet open={pickerOpen !== null} onClose={()=>setPickerOpen(null)} dark={dark} title="Sa couleur">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 14, padding:'4px 6px 4px' }}>
          {PLAYER_PALETTE.map(c => {
            const used = players.some((p, idx) => p.color === c && idx !== pickerOpen);
            const cur = pickerOpen !== null && players[pickerOpen]?.color === c;
            return (
              <button key={c} onClick={()=>{ update(pickerOpen, { color: c }); setPickerOpen(null); }}
                disabled={used} style={{
                  background:'transparent', border:'none', padding: 6,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  opacity: used ? 0.25 : 1, cursor: used ? 'default' : 'pointer',
                }}>
                <div style={{
                  width: 40, height: 40, borderRadius:99, background: c,
                  boxShadow: cur ? `0 0 0 3px ${t.cardBg}, 0 0 0 5px ${c}` : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
                }}/>
              </button>
            );
          })}
        </div>
        <div style={{ textAlign:'center', fontFamily:'Inter, sans-serif', fontSize:11, color: t.inkSoft, marginTop:10 }}>
          Les couleurs déjà prises sont grisées.
        </div>
      </BottomSheet>
    </PaperPage>
  );
}

Object.assign(window, {
  HomeScreen, ModesScreen, PlayersScreen,
});
