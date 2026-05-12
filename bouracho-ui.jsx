// Bouracho — shared UI primitives
// Paper, sketch borders, buttons, scribble accents, color popovers

// ───────── Tokens hook ─────────
function useTokens(dark) {
  return {
    paper:    dark ? '#1B1815' : '#FAF7F0',
    paperAlt: dark ? '#24201C' : '#F3EEE3',
    cardBg:   dark ? '#2A2521' : '#FFFCF5',
    ink:      dark ? '#F5F0E6' : '#1A1A1A',
    inkSoft:  dark ? 'rgba(245,240,230,0.65)' : 'rgba(26,26,26,0.55)',
    inkFaint: dark ? 'rgba(245,240,230,0.18)' : 'rgba(26,26,26,0.12)',
    rule:     dark ? 'rgba(245,240,230,0.10)' : 'rgba(26,26,26,0.08)',
    shadow:   dark ? '0 6px 20px rgba(0,0,0,0.45), 0 1px 2px rgba(0,0,0,0.5)' :
                     '0 6px 16px rgba(60,40,20,0.07), 0 1px 2px rgba(60,40,20,0.06)',
    softShadow: dark ? '0 2px 10px rgba(0,0,0,0.35)' : '0 2px 8px rgba(60,40,20,0.05)',
  };
}

// ───────── Paper page ─────────
function PaperPage({ dark, children, style = {} }) {
  const t = useTokens(dark);
  return (
    <div className={dark ? 'paper-grain-dark' : 'paper-grain'} style={{
      minHeight: '100%', background: t.paper, color: t.ink,
      position: 'relative', ...style,
    }}>
      {children}
    </div>
  );
}

// ───────── Caveat heading ─────────
function H1({ children, style = {}, dark }) {
  const t = useTokens(dark);
  return <h1 style={{
    fontFamily: 'Caveat, cursive', fontWeight: 700, fontSize: 38,
    lineHeight: 1, margin: 0, color: t.ink, letterSpacing: 0.2, ...style,
  }}>{children}</h1>;
}
function H2({ children, style = {}, dark }) {
  const t = useTokens(dark);
  return <h2 style={{
    fontFamily: 'Caveat, cursive', fontWeight: 600, fontSize: 28,
    lineHeight: 1, margin: 0, color: t.ink, ...style,
  }}>{children}</h2>;
}
function Label({ children, style = {}, dark }) {
  const t = useTokens(dark);
  return <div style={{
    fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600,
    textTransform: 'uppercase', letterSpacing: 1.4,
    color: t.inkSoft, ...style,
  }}>{children}</div>;
}

// ───────── Hand-drawn squiggle underline ─────────
function Squiggle({ color = '#E85D3C', w = 80, style = {} }) {
  return (
    <svg width={w} height="8" viewBox={`0 0 ${w} 8`} style={{ display:'block', ...style }}>
      <path d={`M 2 5 Q ${w*0.2} 1, ${w*0.4} 4 T ${w*0.7} 4 T ${w-2} 3`}
            stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ───────── Primary CTA — orange pill with Caveat ─────────
function PrimaryCTA({ children, onClick, accent = '#E85D3C', dark, style = {}, disabled }) {
  const t = useTokens(dark);
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      width: '100%', minHeight: 56, padding: '14px 22px',
      borderRadius: 18, border: 'none',
      background: disabled ? t.inkFaint : accent, color: '#fff',
      fontFamily: 'Caveat, cursive', fontWeight: 600, fontSize: 26,
      letterSpacing: 0.4, cursor: disabled ? 'default' : 'pointer',
      boxShadow: disabled ? 'none' :
        `0 4px 0 ${shade(accent, -25)}, 0 8px 18px ${alpha(accent, 0.35)}`,
      transition: 'transform 0.15s, box-shadow 0.15s',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}
    onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'translateY(2px)')}
    onMouseUp={e => !disabled && (e.currentTarget.style.transform = '')}
    onMouseLeave={e => !disabled && (e.currentTarget.style.transform = '')}
    >{children}</button>
  );
}

// ───────── Ghost / secondary button ─────────
function GhostBtn({ children, onClick, dark, style = {} }) {
  const t = useTokens(dark);
  return (
    <button onClick={onClick} style={{
      padding: '10px 18px', minHeight: 44, borderRadius: 14,
      background: 'transparent', color: t.ink,
      border: `1.5px solid ${t.inkFaint}`,
      fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 500,
      cursor: 'pointer', ...style,
    }}>{children}</button>
  );
}

// ───────── Sketchy paper card ─────────
function PaperCard({ children, dark, rotation = 0, style = {}, border = true }) {
  const t = useTokens(dark);
  return (
    <div style={{
      background: t.cardBg, borderRadius: 14,
      border: border ? `1.5px solid ${t.ink}` : 'none',
      boxShadow: t.shadow,
      transform: rotation ? `rotate(${rotation}deg)` : undefined,
      position: 'relative',
      ...style,
    }}>{children}</div>
  );
}

// ───────── Mode/category chip ─────────
function Chip({ active, color, children, onClick, dark, style = {} }) {
  const t = useTokens(dark);
  return (
    <button onClick={onClick} style={{
      padding: '7px 14px', borderRadius: 999,
      border: `1.5px solid ${active ? color : t.inkFaint}`,
      background: active ? alpha(color, dark ? 0.25 : 0.15) : 'transparent',
      color: active ? (dark ? color : shade(color, -10)) : t.ink,
      fontFamily: 'Caveat, cursive', fontSize: 19, fontWeight: 500,
      cursor: 'pointer', whiteSpace: 'nowrap',
      display: 'inline-flex', alignItems: 'center', gap: 6,
      transition: 'all 0.15s',
      ...style,
    }}>
      {active && <span style={{ width:6, height:6, borderRadius:99, background:color }}/>}
      {children}
    </button>
  );
}

// ───────── Top bar (back arrow + title + right slot) ─────────
function TopBar({ onBack, title, right, dark, sub }) {
  const t = useTokens(dark);
  return (
    <div style={{ padding: '14px 16px 8px', display:'flex', alignItems:'flex-start', gap: 12 }}>
      <button onClick={onBack} style={{
        background:'transparent', border:'none', padding:6, margin:'-6px 0 0 -6px',
        cursor:'pointer', color: t.ink, lineHeight:0,
      }}>
        <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 3 L7 11 L14 19" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <div style={{ flex:1, textAlign:'center' }}>
        <div style={{ fontFamily:'Caveat, cursive', fontSize: 24, lineHeight: 1, fontWeight:600 }}>{title}</div>
        {sub && <div style={{ fontFamily:'Inter, sans-serif', fontSize: 11, color: t.inkSoft, marginTop: 4, letterSpacing: 0.8 }}>{sub}</div>}
      </div>
      <div style={{ width: 28, display:'flex', justifyContent:'flex-end' }}>{right}</div>
    </div>
  );
}

// ───────── Color dot ─────────
function ColorDot({ color, size = 22, onClick, ring = false, style = {} }) {
  return (
    <button onClick={onClick} style={{
      width: size, height: size, borderRadius:99,
      background: color, border:'none', padding:0,
      boxShadow: ring ? `0 0 0 2px #FAF7F0, 0 0 0 ${2 + 2}px ${color}` : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
      cursor: onClick ? 'pointer' : 'default',
      flexShrink: 0,
      ...style,
    }} />
  );
}

// ───────── Bottom sheet (for color picker, etc.) ─────────
function BottomSheet({ open, onClose, children, dark, title }) {
  const t = useTokens(dark);
  if (!open) return null;
  return (
    <div style={{
      position:'absolute', inset:0, zIndex: 80,
      display:'flex', flexDirection:'column', justifyContent:'flex-end',
      animation: 'fade-in 0.2s ease-out',
    }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(20,15,10,0.35)' }}/>
      <div style={{
        position:'relative', background: t.cardBg, color: t.ink,
        borderTopLeftRadius: 26, borderTopRightRadius: 26,
        padding: '14px 22px 28px',
        boxShadow: '0 -10px 30px rgba(0,0,0,0.18)',
        animation: 'fade-in 0.25s ease-out',
      }}>
        <div style={{ width:42, height:5, borderRadius:99, background: t.inkFaint, margin:'0 auto 14px' }}/>
        {title && <H2 dark={dark} style={{ textAlign:'center', marginBottom: 18 }}>{title}</H2>}
        {children}
      </div>
    </div>
  );
}

// ───────── Tiny utilities ─────────
function alpha(hex, a) {
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2),16);
  const g = parseInt(h.substring(2,4),16);
  const b = parseInt(h.substring(4,6),16);
  return `rgba(${r},${g},${b},${a})`;
}
function shade(hex, pct) {
  // pct in -100..100; negative darkens
  const h = hex.replace('#','');
  let r = parseInt(h.substring(0,2),16);
  let g = parseInt(h.substring(2,4),16);
  let b = parseInt(h.substring(4,6),16);
  const k = pct/100;
  r = Math.max(0, Math.min(255, Math.round(r + (k>0 ? (255-r) : r) * k)));
  g = Math.max(0, Math.min(255, Math.round(g + (k>0 ? (255-g) : g) * k)));
  b = Math.max(0, Math.min(255, Math.round(b + (k>0 ? (255-b) : b) * k)));
  return '#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
}

// ───────── Tape strip (decorative) ─────────
function Tape({ color = 'rgba(232,178,60,0.45)', w = 60, h = 18, style = {} }) {
  return <div style={{
    width: w, height: h, background: color,
    boxShadow: 'inset 0 0 12px rgba(0,0,0,0.08)',
    ...style,
  }}/>;
}

// ───────── Sketch corner mark (small doodle dots/stars) ─────────
function StarDoodle({ color = '#E85D3C', size = 14, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" style={style}>
      <path d="M7 1 L8.4 5.2 L13 7 L8.4 8.8 L7 13 L5.6 8.8 L1 7 L5.6 5.2 Z" fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  );
}

Object.assign(window, {
  useTokens, PaperPage, H1, H2, Label, Squiggle, PrimaryCTA, GhostBtn,
  PaperCard, Chip, TopBar, ColorDot, BottomSheet, Tape, StarDoodle,
  alpha, shade,
});
