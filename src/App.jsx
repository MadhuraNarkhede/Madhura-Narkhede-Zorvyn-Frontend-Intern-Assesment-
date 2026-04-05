import { useState, useEffect, useRef } from "react";

/* ── Themes ─────────────────────────────────────────────────── */
const themes = {
  light: {
    bg:"#f0f4f8", surface:"#f6fafd", card:"#ffffff",
    cardShadow:"0 4px 40px rgba(23,28,31,0.05)",
    chip:"#e8eef2", chipText:"#5a7a88",
    textPrimary:"#171c1f", textSecondary:"#5a7a88", textMuted:"#7a9aa8",
    accent:"#004d64", accentLight:"#e0eff3",
    progressBg:"#e0eff3", hoverRow:"#f5f8fa", inputBg:"#e8eef2",
    navActive:"#fff", navActiveBorder:"#a3c4ce",
    sidebarActive:"#e0eff3",
    tealCard:"#004d64", tealCardText:"#cde8f0", tealCardMuted:"#7ab8c8",
    donutTrack:"#e8eef2",
    badgeExpBg:"#fde8e8", badgeExpText:"#b91c1c",
    badgeIncBg:"#d1fae5", badgeIncText:"#065f46",
    badgePendBg:"#fef3c7", badgePendText:"#92400e",
    filterBtn:"#e8eef2", filterBtnText:"#5a7a88",
    spikeBg:"#fff5f5", saverBg:"#f0faf5",
    modalOverlay:"rgba(0,0,0,0.35)",
    inputBorder:"#c8d9e0",
    danger:"#dc2626",
    warning:"#d97706",
    success:"#059669",
  },
  dark: {
    bg:"#0d1416", surface:"#111a1d", card:"#182025",
    cardShadow:"0 4px 40px rgba(0,0,0,0.35)",
    chip:"#1e2c31", chipText:"#7ab8c8",
    textPrimary:"#e8f4f8", textSecondary:"#7ab8c8", textMuted:"#4d7a8a",
    accent:"#00b4d8", accentLight:"#0d2d38",
    progressBg:"#1e3540", hoverRow:"#1e2c31", inputBg:"#1e2c31",
    navActive:"#1e2c31", navActiveBorder:"#2a5060",
    sidebarActive:"#1a3040",
    tealCard:"#003345", tealCardText:"#90cfe0", tealCardMuted:"#4d7a8a",
    donutTrack:"#1e3540",
    badgeExpBg:"#3d1515", badgeExpText:"#f87171",
    badgeIncBg:"#0d2e1e", badgeIncText:"#34d399",
    badgePendBg:"#2e2000", badgePendText:"#fbbf24",
    filterBtn:"#1e2c31", filterBtnText:"#7ab8c8",
    spikeBg:"#2a1515", saverBg:"#0d2a1e",
    modalOverlay:"rgba(0,0,0,0.6)",
    inputBorder:"#1e3540",
    danger:"#f87171",
    warning:"#fbbf24",
    success:"#34d399",
  },
};

/* ── Initial Transactions ───────────────────────────────────── */
const initialTx = [
  { id:1, date:"Oct 24, 2023", time:"10:42 AM", desc:"Steel Structure – Phase 2",   cat:"Materials", amount:-12450, type:"EXPENSE", status:"COMPLETED" },
  { id:2, date:"Oct 22, 2023", time:"03:15 PM", desc:"Client Retention – Retainer", cat:"Revenue",   amount:8200,   type:"INCOME",  status:"COMPLETED" },
  { id:3, date:"Oct 21, 2023", time:"09:00 AM", desc:"Consulting: HVAC Design",     cat:"Services",  amount:-2100,  type:"EXPENSE", status:"PENDING"   },
  { id:4, date:"Oct 20, 2023", time:"11:30 AM", desc:"Land Acquisition Tax",        cat:"Gov Fees",  amount:-4500,  type:"EXPENSE", status:"COMPLETED" },
  { id:5, date:"Oct 18, 2023", time:"02:10 PM", desc:"Interior Fixtures – Batch 3", cat:"Materials", amount:-6800,  type:"EXPENSE", status:"COMPLETED" },
  { id:6, date:"Oct 15, 2023", time:"08:45 AM", desc:"Project Alpha – Milestone 2", cat:"Revenue",   amount:24000,  type:"INCOME",  status:"COMPLETED" },
  { id:7, date:"Oct 12, 2023", time:"04:30 PM", desc:"Site Logistics – Transport",  cat:"Logistics", amount:-1340,  type:"EXPENSE", status:"PENDING"   },
  { id:8, date:"Oct 10, 2023", time:"10:00 AM", desc:"Architectural Review Fee",    cat:"Services",  amount:-3200,  type:"EXPENSE", status:"COMPLETED" },
];

/* ── Auth Screen ────────────────────────────────────────────── */
function AuthScreen({ onLogin }) {
  const [role, setRole] = useState("admin");
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("");
  const [err, setErr]   = useState("");

  const creds = {
    admin:  { pass:"admin123",  label:"Admin",  initials:"AD" },
    viewer: { pass:"viewer123", label:"Viewer", initials:"VW" },
  };

  const handleLogin = () => {
    if (pass === creds[role].pass) {
      onLogin({ role, label: creds[role].label, initials: creds[role].initials, name: role === "admin" ? "Admin User" : "View Only" });
    } else {
      setErr("Invalid credentials. Try again.");
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:"#0d1416", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Manrope',sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');`}</style>
      <div style={{ width:400, background:"#182025", borderRadius:20, padding:40, boxShadow:"0 20px 80px rgba(0,0,0,0.5)" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:56, height:56, borderRadius:16, background:"#004d64", display:"inline-flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="white"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="white" opacity=".6"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="white" opacity=".6"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" opacity=".3"/></svg>
          </div>
          <div style={{ fontWeight:800, fontSize:22, color:"#e8f4f8", letterSpacing:"-0.02em" }}>The Ledger</div>
          <div style={{ fontSize:12, color:"#4d7a8a", letterSpacing:"0.12em", marginTop:4 }}>WEALTH MANAGEMENT</div>
        </div>

        {/* Role selector */}
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:11, color:"#4d7a8a", letterSpacing:"0.1em", marginBottom:8 }}>SELECT ROLE</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {["admin","viewer"].map(r => (
              <button key={r} onClick={() => { setRole(r); setUser(r); setPass(""); setErr(""); }} style={{ padding:"12px", borderRadius:12, border: role===r ? "2px solid #00b4d8" : "2px solid #1e3540", background: role===r ? "#0d2d38" : "transparent", color: role===r ? "#00b4d8" : "#4d7a8a", fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"Manrope,sans-serif", transition:"all 0.15s" }}>
                {r === "admin" ? "🛡 Admin" : "👁 Viewer"}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:11, color:"#4d7a8a", letterSpacing:"0.1em", marginBottom:6 }}>USERNAME</div>
          <input value={user} readOnly style={{ width:"100%", padding:"12px 14px", borderRadius:10, background:"#0d1416", border:"1.5px solid #1e3540", color:"#7ab8c8", fontSize:13, fontFamily:"Inter,sans-serif", boxSizing:"border-box", outline:"none" }}/>
        </div>

        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:11, color:"#4d7a8a", letterSpacing:"0.1em", marginBottom:6 }}>PASSWORD</div>
          <input type="password" value={pass} onChange={e=>{setPass(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder={role==="admin"?"admin123":"viewer123"} style={{ width:"100%", padding:"12px 14px", borderRadius:10, background:"#0d1416", border:"1.5px solid #1e3540", color:"#e8f4f8", fontSize:13, fontFamily:"Inter,sans-serif", boxSizing:"border-box", outline:"none" }}/>
        </div>

        {err && <div style={{ fontSize:12, color:"#f87171", marginBottom:12, textAlign:"center" }}>{err}</div>}

        <button onClick={handleLogin} style={{ width:"100%", padding:"14px", borderRadius:12, background:"#004d64", color:"#fff", fontWeight:700, fontSize:15, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif", letterSpacing:"0.02em" }}>
          Sign In →
        </button>

        <div style={{ marginTop:16, textAlign:"center", fontSize:11, color:"#4d7a8a" }}>
          Demo: admin / admin123 &nbsp;|&nbsp; viewer / viewer123
        </div>
      </div>
    </div>
  );
}

/* ── Primitives ─────────────────────────────────────────────── */
function Card({ t, children, style={} }) {
  return <div style={{ background:t.card, borderRadius:16, boxShadow:t.cardShadow, ...style }}>{children}</div>;
}

function Badge({ label, bg, color }) {
  return <span style={{ background:bg, color, fontSize:10, fontWeight:700, letterSpacing:"0.06em", padding:"3px 10px", borderRadius:9999, fontFamily:"Inter,sans-serif", whiteSpace:"nowrap" }}>{label}</span>;
}

function ProgressBar({ t, pct, opacity=1 }) {
  return (
    <div style={{ background:t.progressBg, borderRadius:9999, height:5 }}>
      <div style={{ background:t.accent, width:`${Math.min(pct,100)}%`, height:"100%", borderRadius:9999, opacity }} />
    </div>
  );
}

function Icon({ path, size=17, color, stroke=1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d={path}/>
    </svg>
  );
}

/* ── SVG Helpers ────────────────────────────────────────────── */
function Sparkline({ color, id="sg" }) {
  const pts = "30,80 70,55 110,70 150,35 190,50 230,20 270,40 310,15 350,30";
  return (
    <svg viewBox="0 0 380 100" style={{ width:"100%", height:96 }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polyline points={pts+" 350,100 30,100"} fill={`url(#${id})`} stroke="none"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

function DonutChart({ t, expenses }) {
  const r=54, cx=70, cy=70, sw=18, circ=2*Math.PI*r;
  const segs=[{p:.70,c:"#004d64"},{p:.20,c:"#006684"},{p:.10,c:"#b2d8e0"}];
  let off=0;
  return (
    <svg viewBox="0 0 140 140" style={{ width:140, height:140 }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={t.donutTrack} strokeWidth={sw}/>
      {segs.map((s,i)=>{
        const d=s.p*circ, g=circ-d, rot=-90+off*360; off+=s.p;
        return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.c} strokeWidth={sw} strokeDasharray={`${d} ${g}`} strokeDashoffset={0} strokeLinecap="butt" transform={`rotate(${rot} ${cx} ${cy})`}/>;
      })}
      <text x={cx} y={cy-6}  textAnchor="middle" fontSize="11" fontWeight="700" fill={t.accent} fontFamily="Manrope,sans-serif">${(expenses/1000).toFixed(1)}k</text>
      <text x={cx} y={cy+10} textAnchor="middle" fontSize="8"  fill={t.textMuted} letterSpacing="1" fontFamily="Inter,sans-serif">TOTAL</text>
    </svg>
  );
}

/* ── Notification Alert Popup ───────────────────────────────── */
function AlertPopup({ t, alerts, onDismiss }) {
  if (!alerts.length) return null;
  const a = alerts[0];
  const colors = {
    danger:  { bg:"#dc2626", icon:"M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" },
    warning: { bg:"#d97706", icon:"M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" },
    info:    { bg:"#0284c7", icon:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  };
  const { bg, icon } = colors[a.type] || colors.warning;

  return (
    <div style={{ position:"fixed", top:80, right:24, zIndex:9999, width:340, animation:"slideInRight 0.3s ease" }}>
      <style>{`@keyframes slideInRight { from { opacity:0; transform:translateX(60px) } to { opacity:1; transform:translateX(0) } }`}</style>
      <div style={{ background:bg, borderRadius:16, padding:20, boxShadow:"0 12px 48px rgba(0,0,0,0.35)", display:"flex", gap:14, alignItems:"flex-start" }}>
        <div style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Icon path={icon} size={18} color="#fff" stroke={2}/>
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"Manrope,sans-serif", fontWeight:700, fontSize:14, color:"#fff", marginBottom:4 }}>{a.title}</div>
          <div style={{ fontFamily:"Inter,sans-serif", fontSize:12, color:"rgba(255,255,255,0.85)", lineHeight:1.5 }}>{a.message}</div>
        </div>
        <button onClick={onDismiss} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
          <Icon path="M18 6L6 18M6 6l12 12" size={13} color="#fff" stroke={2.5}/>
        </button>
      </div>
      {alerts.length > 1 && (
        <div style={{ textAlign:"center", marginTop:6, fontFamily:"Inter,sans-serif", fontSize:11, color:"#fff", opacity:0.7 }}>
          +{alerts.length - 1} more alert{alerts.length > 2 ? "s" : ""}
        </div>
      )}
    </div>
  );
}

/* ── Add Transaction Modal ──────────────────────────────────── */
function AddTxModal({ t, onClose, onAdd }) {
  const [form, setForm] = useState({ desc:"", amount:"", cat:"Materials", type:"EXPENSE", status:"COMPLETED", date:"", time:"" });
  const [err, setErr] = useState("");

  const categories = ["Materials","Revenue","Services","Gov Fees","Logistics","Utilities","Salaries","Marketing","Other"];

  const now = () => {
    const d = new Date();
    return {
      date: d.toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"}),
      time: d.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:true}),
    };
  };

  const handleSubmit = () => {
    if (!form.desc.trim()) { setErr("Description is required."); return; }
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) { setErr("Enter a valid positive amount."); return; }
    const { date, time } = now();
    const amt = form.type === "EXPENSE" ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount));
    onAdd({ ...form, amount: amt, date: form.date || date, time: form.time || time, id: Date.now() });
    onClose();
  };

  const inp = (extra={}) => ({ width:"100%", padding:"10px 12px", borderRadius:10, background:t.inputBg, border:`1.5px solid ${t.inputBorder}`, color:t.textPrimary, fontSize:13, fontFamily:"Inter,sans-serif", boxSizing:"border-box", outline:"none", ...extra });
  const lbl = { fontSize:11, color:t.textMuted, letterSpacing:"0.1em", marginBottom:5, display:"block" };

  return (
    <div style={{ position:"fixed", inset:0, background:t.modalOverlay, zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:t.card, borderRadius:20, padding:32, width:460, boxShadow:"0 24px 80px rgba(0,0,0,0.35)", maxHeight:"90vh", overflowY:"auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <div style={{ fontFamily:"Manrope,sans-serif", fontWeight:800, fontSize:18, color:t.textPrimary }}>Add Transaction</div>
          <button onClick={onClose} style={{ width:32, height:32, borderRadius:8, background:t.chip, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon path="M18 6L6 18M6 6l12 12" size={14} color={t.textMuted} stroke={2.5}/>
          </button>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
          <div style={{ gridColumn:"span 2" }}>
            <label style={lbl}>DESCRIPTION</label>
            <input style={inp()} placeholder="e.g. Office Supplies" value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})}/>
          </div>
          <div>
            <label style={lbl}>AMOUNT (USD)</label>
            <input style={inp()} type="number" min="0" placeholder="0.00" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
          </div>
          <div>
            <label style={lbl}>TYPE</label>
            <select style={inp({ cursor:"pointer" })} value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
          </div>
          <div>
            <label style={lbl}>CATEGORY</label>
            <select style={inp({ cursor:"pointer" })} value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>
              {categories.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>STATUS</label>
            <select style={inp({ cursor:"pointer" })} value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
              <option value="COMPLETED">Completed</option>
              <option value="PENDING">Pending</option>
            </select>
          </div>
          <div style={{ gridColumn:"span 2" }}>
            <label style={lbl}>DATE (optional – defaults to today)</label>
            <input style={inp()} type="text" placeholder="e.g. Nov 01, 2023" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
          </div>
        </div>

        {err && <div style={{ fontSize:12, color:t.danger, marginBottom:12 }}>⚠ {err}</div>}

        <div style={{ display:"flex", gap:10, marginTop:4 }}>
          <button onClick={onClose} style={{ flex:1, padding:"12px", borderRadius:12, background:t.chip, color:t.textSecondary, fontWeight:600, fontSize:14, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif" }}>Cancel</button>
          <button onClick={handleSubmit} style={{ flex:2, padding:"12px", borderRadius:12, background:t.accent, color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif" }}>Add Transaction</button>
        </div>
      </div>
    </div>
  );
}

/* ── Notification Settings Modal ────────────────────────────── */
function NotifSettingsModal({ t, limits, onClose, onSave }) {
  const [vals, setVals] = useState({ ...limits });
  const lbl = { fontSize:11, color:t.textMuted, letterSpacing:"0.1em", marginBottom:5, display:"block" };
  const inp = { width:"100%", padding:"10px 12px", borderRadius:10, background:t.inputBg, border:`1.5px solid ${t.inputBorder}`, color:t.textPrimary, fontSize:13, fontFamily:"Inter,sans-serif", boxSizing:"border-box", outline:"none" };

  return (
    <div style={{ position:"fixed", inset:0, background:t.modalOverlay, zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:t.card, borderRadius:20, padding:32, width:400, boxShadow:"0 24px 80px rgba(0,0,0,0.35)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <div style={{ fontFamily:"Manrope,sans-serif", fontWeight:800, fontSize:18, color:t.textPrimary }}>🔔 Alert Thresholds</div>
          <button onClick={onClose} style={{ width:32, height:32, borderRadius:8, background:t.chip, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon path="M18 6L6 18M6 6l12 12" size={14} color={t.textMuted} stroke={2.5}/>
          </button>
        </div>
        <div style={{ fontFamily:"Inter,sans-serif", fontSize:12, color:t.textMuted, marginBottom:20, lineHeight:1.6 }}>
          Set expense or withdrawal limits. You'll receive a popup alert when any transaction exceeds these amounts.
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={lbl}>SINGLE EXPENSE LIMIT ($)</label>
            <input style={inp} type="number" min="0" value={vals.singleExpense} onChange={e=>setVals({...vals,singleExpense:Number(e.target.value)})}/>
          </div>
          <div>
            <label style={lbl}>TOTAL MONTHLY EXPENSE LIMIT ($)</label>
            <input style={inp} type="number" min="0" value={vals.monthlyExpense} onChange={e=>setVals({...vals,monthlyExpense:Number(e.target.value)})}/>
          </div>
          <div>
            <label style={lbl}>SINGLE WITHDRAWAL LIMIT ($)</label>
            <input style={inp} type="number" min="0" value={vals.singleWithdrawal} onChange={e=>setVals({...vals,singleWithdrawal:Number(e.target.value)})}/>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:24 }}>
          <button onClick={onClose} style={{ flex:1, padding:"12px", borderRadius:12, background:t.chip, color:t.textSecondary, fontWeight:600, fontSize:14, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif" }}>Cancel</button>
          <button onClick={()=>{onSave(vals);onClose();}} style={{ flex:2, padding:"12px", borderRadius:12, background:t.accent, color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif" }}>Save Limits</button>
        </div>
      </div>
    </div>
  );
}

/* ── Shell / Layout ─────────────────────────────────────────── */
function Shell({ t, dark, setDark, activeNav, setActiveNav, authUser, onLogout, notifCount, onBellClick, children }) {
  const navItems = ["Dashboard","Transactions","Insights","Settings"];
  const sideItems = [
    { label:"Dashboard",    path:"M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" },
    { label:"Transactions", path:"M4 6h16M4 12h16M4 18h16" },
    { label:"Insights",     path:"M3 17l5-5 4 4 9-9" },
    { label:"Settings",     path:"M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" },
  ];
  const S = (s={}) => ({ fontFamily:"Inter,sans-serif", ...s });
  const M = (s={}) => ({ fontFamily:"Manrope,sans-serif", ...s });

  return (
    <div style={{ minHeight:"100vh", background:t.bg }}>
      <header style={{ background:t.surface, height:64, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px", position:"sticky", top:0, zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:36 }}>
          <div>
            <div style={M({ fontWeight:800, fontSize:17, color:t.accent, letterSpacing:"-0.02em" })}>The Ledger</div>
            <div style={S({ fontSize:9, letterSpacing:"0.14em", color:t.textMuted })}>WEALTH MANAGEMENT</div>
          </div>
          <nav style={{ display:"flex", gap:2 }}>
            {navItems.map(item => (
              <button key={item} onClick={() => setActiveNav(item)} style={S({
                padding:"6px 16px", borderRadius:9999, fontSize:14, cursor:"pointer", fontWeight:500,
                transition:"all 0.15s", background: activeNav===item ? t.navActive : "transparent",
                color: activeNav===item ? t.accent : t.textSecondary,
                border: activeNav===item ? `1.5px dashed ${t.navActiveBorder}` : "1.5px solid transparent",
              })}>{item}</button>
            ))}
          </nav>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          {/* Role badge */}
          <div style={S({ padding:"4px 12px", borderRadius:9999, background: authUser.role==="admin"?"#004d6433":"#1e3540", color: authUser.role==="admin"?t.accent:t.textMuted, fontSize:11, fontWeight:600, letterSpacing:"0.08em" })}>
            {authUser.role==="admin"?"🛡 ADMIN":"👁 VIEWER"}
          </div>
          {/* Theme toggle */}
          <button onClick={() => setDark(!dark)} style={{ width:38, height:38, borderRadius:12, background:t.chip, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", border:"none" }}>
            {dark
              ? <Icon path="M12 2v2m0 16v2M2 12h2m16 0h2m-3.05-7.95-1.41 1.41M5.46 18.54l-1.41 1.41M18.95 18.54l-1.41-1.41M5.46 5.46 4.05 4.05M12 7a5 5 0 100 10A5 5 0 0012 7z" size={17} color={t.accent}/>
              : <Icon path="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" size={17} color={t.textSecondary}/>
            }
          </button>
          {/* Bell with badge */}
          <button onClick={onBellClick} style={{ width:38, height:38, borderRadius:12, background:t.chip, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", border:"none", position:"relative" }}>
            <Icon path="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" size={17} color={t.textSecondary}/>
            {notifCount > 0 && <span style={{ position:"absolute", top:5, right:5, width:14, height:14, borderRadius:"50%", background:"#dc2626", color:"#fff", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>{notifCount}</span>}
          </button>
          <div style={M({ width:36, height:36, borderRadius:"50%", background:t.accent, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:13, fontWeight:700 })}>{authUser.initials}</div>
          <button onClick={onLogout} title="Logout" style={{ width:38, height:38, borderRadius:12, background:t.chip, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", border:"none" }}>
            <Icon path="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" size={17} color={t.textSecondary}/>
          </button>
        </div>
      </header>

      <div style={{ display:"flex" }}>
        <aside style={{ width:192, background:t.surface, padding:"28px 10px", display:"flex", flexDirection:"column", justifyContent:"space-between", minHeight:"calc(100vh - 64px)", position:"sticky", top:64, alignSelf:"flex-start" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:"0 8px", marginBottom:28 }}>
              <div style={{ width:40, height:40, borderRadius:12, background:t.accent, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="white"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="white" opacity=".6"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="white" opacity=".6"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" opacity=".3"/></svg>
              </div>
              <div>
                <div style={M({ fontWeight:700, fontSize:13, color:t.accent })}>The Vault</div>
                <div style={S({ fontSize:11, color:t.textMuted })}>Premium Finance</div>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
              {sideItems.map(({ label, path }) => (
                <div key={label} onClick={() => setActiveNav(label)} style={S({
                  display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
                  borderRadius:12, cursor:"pointer", fontSize:14, fontWeight: activeNav===label ? 600 : 500,
                  color: activeNav===label ? t.accent : t.textSecondary,
                  background: activeNav===label ? t.sidebarActive : "transparent",
                  transition:"background 0.15s",
                })}>
                  <Icon path={path} size={15} color={activeNav===label ? t.accent : t.textSecondary} stroke={1.8}/>
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:3, padding:"0 4px" }}>
            {[
              { label:"Help Center",      path:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
              { label:"Account Settings", path:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
            ].map(({ label, path }) => (
              <div key={label} style={S({ display:"flex", alignItems:"center", gap:10, padding:"9px 14px", borderRadius:12, cursor:"pointer", fontSize:13, color:t.textMuted })}>
                <Icon path={path} size={14} color={t.textMuted} stroke={1.7}/>
                {label}
              </div>
            ))}
          </div>
        </aside>
        <main style={{ flex:1, padding:24, minWidth:0, maxWidth:"100%" }}>{children}</main>
      </div>
    </div>
  );
}

/* ── Dashboard Page ─────────────────────────────────────────── */
function Dashboard({ t, dark, transactions }) {
  const [range, setRange] = useState("1M");
  const lineColor = dark ? "#00b4d8" : "#004d64";
  const S = (s={}) => ({ fontFamily:"Inter,sans-serif", ...s });
  const M = (s={}) => ({ fontFamily:"Manrope,sans-serif", ...s });

  const income   = transactions.filter(tx=>tx.type==="INCOME").reduce((a,tx)=>a+tx.amount,0);
  const expenses = transactions.filter(tx=>tx.type==="EXPENSE").reduce((a,tx)=>a+Math.abs(tx.amount),0);
  const netWorth = 2840432 + income - expenses;

  const spendCats = [
    { label:"Operations", pct:70, color:"#004d64" },
    { label:"Materials",  pct:20, color:"#006684" },
    { label:"Travel",     pct:10, color:"#b2d8e0" },
  ];
  const topSpend = [
    { label:"Materials",  pct:45 },
    { label:"Consulting", pct:28 },
    { label:"Logistics",  pct:15 },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20 }}>
        <Card t={t} style={{ padding:24 }}>
          <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:12 })}>NET WORTH</div>
          <div style={M({ fontWeight:800, fontSize:"1.85rem", color:t.accent, letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:10 })}>${netWorth.toLocaleString()}</div>
          <div style={S({ display:"flex", alignItems:"center", gap:6, fontSize:13, color:"#059669" })}>
            <Icon path="M13 7l-5 5-5-5" size={13} color="#059669"/> +4.2% from last month
          </div>
        </Card>
        <Card t={t} style={{ padding:24 }}>
          <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:12 })}>MONTHLY INCOME</div>
          <div style={M({ fontWeight:800, fontSize:"1.85rem", color:t.textPrimary, letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:14 })}>${income.toLocaleString()}</div>
          <ProgressBar t={t} pct={57}/>
        </Card>
        <Card t={t} style={{ padding:24 }}>
          <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:12 })}>MONTHLY EXPENSES</div>
          <div style={M({ fontWeight:800, fontSize:"1.85rem", color:"#dc2626", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:10 })}>-${expenses.toLocaleString()}</div>
          <div style={S({ fontSize:12, color:t.textMuted })}>⊙ {Math.round((expenses/income)*100)||43}% of total revenue</div>
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:20 }}>
        <Card t={t} style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <div style={M({ fontWeight:700, fontSize:17, color:t.textPrimary })}>Balance Over Time</div>
              <div style={S({ fontSize:12, color:t.textMuted, marginTop:3 })}>August 2023</div>
            </div>
            <div style={{ display:"flex", gap:3 }}>
              {["1W","1M","1Y"].map(r => (
                <button key={r} onClick={() => setRange(r)} style={S({ padding:"4px 12px", borderRadius:8, fontSize:12, fontWeight:500, cursor:"pointer", border:"none", background: range===r ? t.accent : "transparent", color: range===r ? "#fff" : t.textMuted })}>{r}</button>
              ))}
            </div>
          </div>
          <Sparkline color={lineColor} id="sg-dash"/>
          <div style={S({ display:"flex", justifyContent:"space-between", fontSize:11, color:t.textMuted, marginTop:6 })}>
            {["Aug 01","Aug 08","Aug 15","Aug 22","Aug 31"].map(d=><span key={d}>{d}</span>)}
          </div>
        </Card>
        <Card t={t} style={{ padding:24 }}>
          <div style={M({ fontWeight:700, fontSize:17, color:t.textPrimary, marginBottom:20 })}>Spending by Category</div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
            <DonutChart t={t} expenses={expenses}/>
            <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:10 }}>
              {spendCats.map(s=>(
                <div key={s.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:13 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ width:9, height:9, borderRadius:"50%", background:s.color, display:"inline-block" }}/>
                    <span style={S({ color:t.textSecondary })}>{s.label}</span>
                  </div>
                  <span style={S({ fontWeight:600, color:t.textPrimary })}>{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:20 }}>
        <Card t={t} style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <div style={M({ fontWeight:700, fontSize:17, color:t.textPrimary })}>Recent Transactions</div>
              <div style={S({ fontSize:12, color:t.textMuted, marginTop:3 })}>Last 30 days activity</div>
            </div>
          </div>
          <div style={S({ display:"grid", gridTemplateColumns:"1fr 2fr 0.9fr 1fr 0.8fr", fontSize:11, fontWeight:500, color:t.textMuted, letterSpacing:"0.07em", padding:"0 10px 10px" })}>
            <span>DATE</span><span>DESCRIPTION</span><span>CATEGORY</span><span>AMOUNT</span><span>TYPE</span>
          </div>
          {transactions.slice(0,4).map((tx,i)=>(
            <div key={tx.id||i} style={{ display:"grid", gridTemplateColumns:"1fr 2fr 0.9fr 1fr 0.8fr", alignItems:"center", padding:"11px 10px", borderRadius:10, fontSize:13 }}>
              <span style={S({ color:t.textMuted, fontSize:11 })}>{tx.date}</span>
              <span style={S({ fontWeight:500, color:t.textPrimary })}>{tx.desc}</span>
              <span style={S({ background:t.chip, color:t.chipText, fontSize:11, padding:"3px 8px", borderRadius:8, width:"fit-content", fontWeight:500 })}>{tx.cat}</span>
              <span style={M({ fontWeight:700, fontSize:13, color: tx.type==="INCOME"?"#059669":"#dc2626" })}>{tx.type==="INCOME"?"+":"-"}${Math.abs(tx.amount).toLocaleString()}</span>
              <Badge label={tx.type} bg={tx.type==="INCOME"?t.badgeIncBg:t.badgeExpBg} color={tx.type==="INCOME"?t.badgeIncText:t.badgeExpText}/>
            </div>
          ))}
        </Card>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={{ background:t.tealCard, borderRadius:16, padding:24 }}>
            <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.tealCardMuted, marginBottom:6 })}>SPENDING TREND</div>
            <div style={S({ fontSize:14, lineHeight:1.7, color:t.tealCardText, marginBottom:16 })}>
              Expenses are down <strong style={{ color:"#fff" }}>12%</strong> from last month, primarily due to lower travel costs.
            </div>
            <button style={S({ fontSize:12, fontWeight:600, color:t.tealCardMuted, background:"none", border:"none", cursor:"pointer", textDecoration:"underline" })}>View Analysis →</button>
          </div>
          <Card t={t} style={{ padding:24, flex:1 }}>
            <div style={M({ fontWeight:700, color:t.textPrimary, marginBottom:16 })}>Top Spending</div>
            {topSpend.map(s=>(
              <div key={s.label} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                  <span style={S({ color:t.textSecondary })}>{s.label}</span>
                  <span style={S({ fontWeight:600, color:t.textPrimary })}>{s.pct}%</span>
                </div>
                <ProgressBar t={t} pct={s.pct} opacity={s.pct===45?1:s.pct===28?0.6:0.35}/>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ── Transactions Page ──────────────────────────────────────── */
function Transactions({ t, transactions, isAdmin, onAdd }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const S = (s={}) => ({ fontFamily:"Inter,sans-serif", ...s });
  const M = (s={}) => ({ fontFamily:"Manrope,sans-serif", ...s });

  const filters = [
    { key:"All", label:"Category: All" },
    { key:"INCOME", label:"Income" },
    { key:"EXPENSE", label:"Expense" },
    { key:"COMPLETED", label:"Completed" },
    { key:"PENDING", label:"Pending" },
  ];

  const filtered = transactions.filter(tx => {
    const q = search.toLowerCase();
    const matchS = tx.desc.toLowerCase().includes(q) || tx.cat.toLowerCase().includes(q);
    const matchF = filter==="All" || tx.type===filter || tx.status===filter;
    return matchS && matchF;
  });

  const topSpend = [{ label:"Materials", pct:45 },{ label:"Consulting", pct:28 },{ label:"Logistics", pct:15 }];

  const totalIncome   = transactions.filter(t=>t.type==="INCOME").reduce((a,tx)=>a+tx.amount,0);
  const totalExpenses = transactions.filter(t=>t.type==="EXPENSE").reduce((a,tx)=>a+Math.abs(tx.amount),0);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28 }}>
        <div>
          <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:6 })}>LEDGER MANAGEMENT</div>
          <div style={M({ fontWeight:800, fontSize:"2rem", color:t.textPrimary, letterSpacing:"-0.02em" })}>Transaction History</div>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {isAdmin && (
            <button onClick={onAdd} style={S({ display:"flex", alignItems:"center", gap:7, background:t.accent, color:"#fff", padding:"8px 16px", borderRadius:12, fontSize:13, fontWeight:500, cursor:"pointer", border:"none" })}>
              <Icon path="M12 5v14M5 12h14" size={12} color="#fff" stroke={2}/> Add Transaction
            </button>
          )}
          <button style={S({ display:"flex", alignItems:"center", gap:8, background:t.chip, color:t.textSecondary, padding:"10px 18px", borderRadius:12, fontSize:13, fontWeight:500, cursor:"pointer", border:"none" })}>
            <Icon path="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" size={13} color={t.textSecondary}/> Export CSV
          </button>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
            <div style={S({ display:"flex", alignItems:"center", gap:8, padding:"10px 16px", borderRadius:12, background:t.inputBg, flex:1, minWidth:180 })}>
              <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" size={13} color={t.textMuted}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions..." style={S({ background:"transparent", border:"none", outline:"none", fontSize:13, color:t.textPrimary, width:"100%" })}/>
            </div>
            {filters.map(f=>(
              <button key={f.key} onClick={() => setFilter(f.key)} style={S({ padding:"8px 14px", borderRadius:9999, fontSize:12, fontWeight:500, cursor:"pointer", border:"none", background: filter===f.key ? t.accent : t.filterBtn, color: filter===f.key ? "#fff" : t.filterBtnText, transition:"all 0.15s" })}>{f.label}</button>
            ))}
          </div>

          <Card t={t} style={{ overflow:"hidden" }}>
            <div style={S({ display:"grid", gridTemplateColumns:"1.4fr 2.5fr 1fr 1fr 1.1fr 0.5fr", padding:"14px 20px", fontSize:11, fontWeight:500, color:t.textMuted, letterSpacing:"0.07em" })}>
              <span>DATE</span><span>DESCRIPTION</span><span>CATEGORY</span><span>AMOUNT</span><span>STATUS</span><span/>
            </div>
            {filtered.length===0
              ? <div style={S({ padding:"32px 20px", textAlign:"center", color:t.textMuted, fontSize:14 })}>No transactions match your filter.</div>
              : filtered.map((tx,i)=>(
                <div key={tx.id||i} style={S({ display:"grid", gridTemplateColumns:"1.4fr 2.5fr 1fr 1fr 1.1fr 0.5fr", alignItems:"center", padding:"14px 20px", fontSize:13, background: i%2===0?"transparent":t.hoverRow+"55" })}>
                  <div>
                    <div style={S({ fontWeight:500, color:t.textPrimary })}>{tx.date}</div>
                    <div style={S({ fontSize:11, color:t.textMuted, marginTop:2 })}>{tx.time}</div>
                  </div>
                  <span style={S({ fontWeight:500, color:t.textPrimary })}>{tx.desc}</span>
                  <span style={S({ background:t.chip, color:t.chipText, fontSize:11, padding:"3px 9px", borderRadius:8, width:"fit-content", fontWeight:500 })}>{tx.cat}</span>
                  <span style={M({ fontWeight:700, fontSize:14, color: tx.type==="INCOME"?"#059669":"#dc2626" })}>{tx.type==="INCOME"?"+":"-"}${Math.abs(tx.amount).toLocaleString()}</span>
                  <Badge label={tx.status} bg={tx.status==="COMPLETED"?t.badgeIncBg:t.badgePendBg} color={tx.status==="COMPLETED"?t.badgeIncText:t.badgePendText}/>
                  <span style={S({ fontSize:16, color:t.textMuted, cursor:"pointer" })}>⋯</span>
                </div>
              ))
            }
            <div style={S({ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 20px", fontSize:12, color:t.textMuted, borderTop:`1px solid ${t.progressBg}` })}>
              <span>Showing {filtered.length} of {transactions.length} transactions</span>
              <div style={{ display:"flex", gap:4 }}>
                {["‹","1","2","3","›"].map((p,i)=>(
                  <button key={i} style={{ width:28, height:28, borderRadius:8, fontSize:12, fontWeight:500, cursor:"pointer", background:p==="1"?t.accent:"transparent", color:p==="1"?"#fff":t.textMuted, border:"none" }}>{p}</button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={{ background:t.tealCard, borderRadius:16, padding:24 }}>
            <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.tealCardMuted, marginBottom:14 })}>CURRENT MONTH</div>
            <div style={S({ fontSize:12, color:t.tealCardMuted, marginBottom:4 })}>Total Revenue</div>
            <div style={M({ fontWeight:800, fontSize:"1.55rem", color:"#fff", letterSpacing:"-0.02em", marginBottom:16 })}>${totalIncome.toLocaleString()}</div>
            <div style={S({ fontSize:12, color:t.tealCardMuted, marginBottom:4 })}>Total Expenses</div>
            <div style={M({ fontWeight:700, fontSize:"1.15rem", color:"#f87171", marginBottom:16 })}>-${totalExpenses.toLocaleString()}</div>
          </div>
          <Card t={t} style={{ padding:24 }}>
            <div style={M({ fontWeight:700, color:t.textPrimary, marginBottom:16 })}>Top Spending</div>
            {topSpend.map(s=>(
              <div key={s.label} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                  <span style={S({ color:t.textSecondary })}>{s.label}</span>
                  <span style={S({ fontWeight:600, color:t.textPrimary })}>{s.pct}%</span>
                </div>
                <ProgressBar t={t} pct={s.pct} opacity={s.pct===45?1:s.pct===28?0.6:0.35}/>
              </div>
            ))}
          </Card>
          {!isAdmin && (
            <div style={{ background:t.spikeBg, borderRadius:14, padding:16, display:"flex", gap:10, alignItems:"flex-start" }}>
              <Icon path="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" size={18} color={t.warning}/>
              <div style={S({ fontSize:12, color:t.textSecondary, lineHeight:1.6 })}>You're in <strong>Viewer mode</strong>. Contact an Admin to add or edit transactions.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Insights Page ──────────────────────────────────────────── */
function Insights({ t, dark, transactions, isAdmin, onAdd }) {
  const [period, setPeriod] = useState("Last 6 Months");
  const lineColor = dark ? "#00b4d8" : "#004d64";
  const S = (s={}) => ({ fontFamily:"Inter,sans-serif", ...s });
  const M = (s={}) => ({ fontFamily:"Manrope,sans-serif", ...s });

  const totalExpenses = transactions.filter(tx=>tx.type==="EXPENSE").reduce((a,tx)=>a+Math.abs(tx.amount),0);
  const totalIncome   = transactions.filter(tx=>tx.type==="INCOME").reduce((a,tx)=>a+tx.amount,0);

  const smartInsights = [
    { accentColor:"#dc2626", text:<>Your <strong>subscription spending</strong> has increased by <span style={{color:"#dc2626",fontWeight:700}}>15%</span> this month. Consider auditing unused services.</> },
    { accentColor:"#059669", text:<>You are <strong>on track</strong> to hit your savings goal for the "New Office" fund by early December.</> },
    { accentColor: dark ? "#00b4d8" : "#004d64", text:<>Largest outlier: <strong>Steel Structure – Phase 2</strong>. This is 3× higher than your average for materials.</> },
  ];

  const breakdown = [
    { label:"Food & Dining",  pct:"15.2%", amount:"$980.45",  bg:t.card },
    { label:"Transport",      pct:"12.0%", amount:"$725.10",  bg: dark?"#1e2c31":"#f0f4f8" },
    { label:"Entertainment",  pct:"9.8%",  amount:"$540.00",  bg: dark?"#0d2a1e":"#d1fae5", textColor: dark?"#34d399":"#065f46" },
    { label:"Health",         pct:"4.5%",  amount:"$210.00",  bg:t.card },
  ];

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
        <div>
          <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:6 })}>ANALYTICAL INTELLIGENCE</div>
          <div style={M({ fontWeight:800, fontSize:"2rem", color:t.textPrimary, letterSpacing:"-0.02em" })}>Insights & Analysis</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
          {isAdmin ? (
            <button onClick={onAdd} style={S({ background:t.accent, color:"#fff", padding:"9px 18px", borderRadius:12, fontSize:13, fontWeight:600, cursor:"pointer", border:"none", display:"flex", alignItems:"center", gap:6 })}>
              <Icon path="M12 5v14M5 12h14" size={12} color="#fff" stroke={2}/> + Add Transaction
            </button>
          ) : (
            <div style={S({ padding:"9px 18px", borderRadius:12, fontSize:13, color:t.textMuted, background:t.chip })}>
              👁 View Only
            </div>
          )}
          {["Last 6 Months","Year to Date","Custom Range"].map(p=>(
            <button key={p} onClick={() => setPeriod(p)} style={S({ padding:"8px 14px", borderRadius:10, fontSize:12, fontWeight:500, cursor:"pointer", border:"none", background: period===p ? t.chip : "transparent", color: period===p ? t.textPrimary : t.textMuted, outline: period===p ? `1px solid ${t.progressBg}` : "none" })}>{p}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20, marginBottom:20 }}>
        <Card t={t} style={{ padding:24, position:"relative" }}>
          <div style={S({ position:"absolute", top:16, right:16, fontSize:10, fontWeight:700, letterSpacing:"0.08em", color:"#dc2626" })}>SPIKE DETECTED</div>
          <div style={{ width:38, height:38, borderRadius:11, background:t.spikeBg, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
            <Icon path="M22 12h-4l-3 9L9 3l-3 9H2" size={16} color="#dc2626"/>
          </div>
          <div style={S({ fontSize:12, color:t.textMuted, marginBottom:4 })}>Biggest Spending Hike</div>
          <div style={M({ fontWeight:800, fontSize:"1.25rem", color:t.textPrimary, marginBottom:6 })}>Materials</div>
          <div style={S({ fontSize:13 })}><span style={{ color:"#dc2626", fontWeight:700 }}>+24.5%</span> <span style={{ color:t.textMuted }}>vs last month</span></div>
        </Card>
        <Card t={t} style={{ padding:24, position:"relative" }}>
          <div style={S({ position:"absolute", top:16, right:16, fontSize:10, fontWeight:700, letterSpacing:"0.08em", color:"#059669" })}>TOP SAVER</div>
          <div style={{ width:38, height:38, borderRadius:11, background:t.saverBg, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
            <Icon path="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zM12 8v4l3 3" size={16} color="#059669"/>
          </div>
          <div style={S({ fontSize:12, color:t.textMuted, marginBottom:4 })}>Top Saving Category</div>
          <div style={M({ fontWeight:800, fontSize:"1.25rem", color:t.textPrimary, marginBottom:6 })}>Dining Out</div>
          <div style={S({ fontSize:13 })}><span style={{ color:"#059669", fontWeight:700 }}>$420.00</span> <span style={{ color:t.textMuted }}>saved this period</span></div>
        </Card>
        <div style={{ background:t.tealCard, borderRadius:16, padding:24 }}>
          <div style={S({ fontSize:10, fontWeight:700, letterSpacing:"0.08em", color:t.tealCardMuted, marginBottom:16 })}>PROJECTION</div>
          <div style={S({ fontSize:12, color:t.tealCardMuted, marginBottom:4 })}>Projected Balance</div>
          <div style={M({ fontWeight:800, fontSize:"1.65rem", color:"#fff", letterSpacing:"-0.02em", marginBottom:6 })}>${(totalIncome - totalExpenses + 8000).toLocaleString()}</div>
          <div style={S({ fontSize:13, color:t.tealCardMuted })}>Estimated by <strong style={{ color:"#fff" }}>Oct 31st</strong></div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:20, marginBottom:20 }}>
        <Card t={t} style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <div style={M({ fontWeight:700, fontSize:17, color:t.textPrimary })}>Monthly Comparison</div>
              <div style={S({ fontSize:12, color:t.textMuted, marginTop:3 })}>Income vs Expenses Analysis</div>
            </div>
          </div>
          <Sparkline color={lineColor} id="sg-ins"/>
          <div style={S({ display:"flex", justifyContent:"space-between", fontSize:11, color:t.textMuted, marginTop:6 })}>
            {["May","Jun","Jul","Aug","Sep","Oct"].map(m=><span key={m}>{m}</span>)}
          </div>
        </Card>
        <Card t={t} style={{ padding:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
            <div style={{ width:32, height:32, borderRadius:10, background:t.accentLight, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon path="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" size={15} color={t.accent}/>
            </div>
            <div style={M({ fontWeight:700, fontSize:16, color:t.textPrimary })}>Smart Insights</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {smartInsights.map((item,i)=>(
              <div key={i} style={S({ padding:"12px 14px", borderRadius:12, background:t.bg, borderLeft:`3px solid ${item.accentColor}`, fontSize:13, color:t.textSecondary, lineHeight:1.65 })}>{item.text}</div>
            ))}
          </div>
          <button style={S({ marginTop:16, width:"100%", padding:"10px", borderRadius:12, background:t.chip, color:t.textSecondary, fontSize:13, fontWeight:500, cursor:"pointer", border:"none" })}>View Recommendations</button>
        </Card>
      </div>

      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:16 }}>
          <div>
            <div style={M({ fontWeight:700, fontSize:18, color:t.textPrimary })}>Detailed Breakdown</div>
            <div style={S({ fontSize:12, color:t.textMuted, marginTop:3 })}>Spending by sub-category hierarchy</div>
          </div>
          <button style={S({ fontSize:13, color:t.accent, fontWeight:500, background:"none", border:"none", cursor:"pointer" })}>Download Report ↓</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 0.85fr", gridTemplateRows:"auto auto", gap:16 }}>
          <div style={{ background: dark?"#0d2d38":"#cde8f0", borderRadius:16, padding:24, gridRow:"span 2", display:"flex", flexDirection:"column", justifyContent:"space-between", minHeight:200 }}>
            <div>
              <div style={S({ fontSize:11, fontWeight:700, color: dark?"#00b4d8":"#004d64", marginBottom:8 })}>38.5% OF TOTAL</div>
              <div style={M({ fontWeight:800, fontSize:"1.4rem", color: dark?"#90cfe0":"#003345" })}>Housing & Utilities</div>
            </div>
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color: dark?"#7ab8c8":"#004d64", fontWeight:500, marginBottom:8 }}>
                <span>Rent/Mortgage</span><span style={M({ fontWeight:700 })}>$2,450.00</span>
              </div>
              <div style={{ background:"rgba(0,77,100,0.2)", borderRadius:9999, height:4 }}>
                <div style={{ background: dark?"#00b4d8":"#004d64", width:"70%", height:"100%", borderRadius:9999 }}/>
              </div>
            </div>
          </div>
          {breakdown.slice(0,2).map(b=>(
            <div key={b.label} style={{ background:b.bg, borderRadius:16, padding:20, boxShadow:b.bg===t.card?t.cardShadow:"none" }}>
              <div style={S({ fontSize:11, color:t.textMuted, marginBottom:8 })}>{b.pct}</div>
              <div style={M({ fontWeight:700, fontSize:15, color:b.textColor||t.textPrimary, marginBottom:12 })}>{b.label}</div>
              <div style={M({ fontWeight:800, fontSize:"1.35rem", color:b.textColor||t.textPrimary })}>{b.amount}</div>
            </div>
          ))}
          {breakdown.slice(2).map(b=>(
            <div key={b.label} style={{ background:b.bg, borderRadius:16, padding:20, boxShadow:b.bg===t.card?t.cardShadow:"none" }}>
              <div style={S({ fontSize:11, color:t.textMuted, marginBottom:8 })}>{b.pct}</div>
              <div style={M({ fontWeight:700, fontSize:15, color:b.textColor||t.textPrimary, marginBottom:12 })}>{b.label}</div>
              <div style={M({ fontWeight:800, fontSize:"1.35rem", color:b.textColor||t.textPrimary })}>{b.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Settings Page ──────────────────────────────────────────── */
function Settings({ t, dark, authUser, limits, onOpenNotifSettings, transactions }) {
  const S = (s={}) => ({ fontFamily:"Inter,sans-serif", ...s });
  const M = (s={}) => ({ fontFamily:"Manrope,sans-serif", ...s });
  const totalExpenses = transactions.filter(tx=>tx.type==="EXPENSE").reduce((a,tx)=>a+Math.abs(tx.amount),0);
  const pct = Math.min(Math.round((totalExpenses/limits.monthlyExpense)*100), 100);

  return (
    <div style={{ maxWidth:680 }}>
      <div style={{ marginBottom:28 }}>
        <div style={S({ fontSize:10, letterSpacing:"0.12em", color:t.textMuted, marginBottom:6 })}>PREFERENCES</div>
        <div style={M({ fontWeight:800, fontSize:"2rem", color:t.textPrimary, letterSpacing:"-0.02em" })}>Settings</div>
      </div>

      {/* Profile */}
      <div style={M({ fontWeight:700, fontSize:16, color:t.textPrimary, marginBottom:12 })}>Profile</div>
      <div style={{ background:t.card, borderRadius:16, padding:24, marginBottom:20, boxShadow:t.cardShadow }}>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:52, height:52, borderRadius:"50%", background:t.accent, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontFamily:"Manrope,sans-serif", fontWeight:800, fontSize:18 }}>{authUser.initials}</div>
          <div>
            <div style={M({ fontWeight:700, fontSize:16, color:t.textPrimary })}>{authUser.name}</div>
            <div style={S({ fontSize:12, color:t.textMuted })}>{authUser.role === "admin" ? "Administrator – Full Access" : "Viewer – Read Only Access"}</div>
          </div>
          <div style={{ marginLeft:"auto" }}>
            <span style={{ background: authUser.role==="admin" ? t.accentLight : t.chip, color: authUser.role==="admin" ? t.accent : t.textMuted, fontSize:12, fontWeight:700, padding:"6px 14px", borderRadius:9999, fontFamily:"Inter,sans-serif" }}>
              {authUser.role === "admin" ? "🛡 Admin" : "👁 Viewer"}
            </span>
          </div>
        </div>
      </div>

      {/* Notification limits */}
      <div style={M({ fontWeight:700, fontSize:16, color:t.textPrimary, marginBottom:12 })}>Alert Thresholds</div>
      <div style={{ background:t.card, borderRadius:16, padding:24, marginBottom:20, boxShadow:t.cardShadow }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
          <div>
            <div style={S({ fontSize:13, color:t.textPrimary, fontWeight:500, marginBottom:4 })}>Expense Limit Notifications</div>
            <div style={S({ fontSize:12, color:t.textMuted })}>Get alerted when transactions exceed your set thresholds.</div>
          </div>
          <button onClick={onOpenNotifSettings} style={{ padding:"8px 16px", borderRadius:10, background:t.accent, color:"#fff", fontSize:13, fontWeight:600, cursor:"pointer", border:"none", fontFamily:"Manrope,sans-serif" }}>Configure</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
          {[
            { label:"Single Expense",   val:`$${limits.singleExpense.toLocaleString()}` },
            { label:"Monthly Total",    val:`$${limits.monthlyExpense.toLocaleString()}` },
            { label:"Single Withdrawal",val:`$${limits.singleWithdrawal.toLocaleString()}` },
          ].map(({ label, val }) => (
            <div key={label} style={{ background:t.bg, borderRadius:12, padding:"12px 14px" }}>
              <div style={S({ fontSize:11, color:t.textMuted, marginBottom:4 })}>{label.toUpperCase()}</div>
              <div style={M({ fontWeight:700, fontSize:15, color:t.accent })}>{val}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}>
            <span style={S({ color:t.textSecondary })}>Monthly expense usage</span>
            <span style={S({ fontWeight:600, color: pct > 80 ? t.danger : pct > 60 ? t.warning : t.success })}>{pct}%</span>
          </div>
          <div style={{ background:t.progressBg, borderRadius:9999, height:8 }}>
            <div style={{ background: pct > 80 ? "#dc2626" : pct > 60 ? "#d97706" : t.accent, width:`${pct}%`, height:"100%", borderRadius:9999, transition:"width 0.4s ease" }}/>
          </div>
          <div style={S({ fontSize:11, color:t.textMuted, marginTop:6 })}>
            ${totalExpenses.toLocaleString()} of ${limits.monthlyExpense.toLocaleString()} monthly limit used
          </div>
        </div>
      </div>

      {/* Role info */}
      <div style={M({ fontWeight:700, fontSize:16, color:t.textPrimary, marginBottom:12 })}>Permissions</div>
      <div style={{ background:t.card, borderRadius:16, padding:24, boxShadow:t.cardShadow }}>
        {[
          { label:"View Transactions",     allowed:true  },
          { label:"View Insights",         allowed:true  },
          { label:"Add Transactions",      allowed:authUser.role==="admin" },
          { label:"Edit Transactions",     allowed:authUser.role==="admin" },
          { label:"Configure Alert Limits",allowed:authUser.role==="admin" },
          { label:"Export CSV",            allowed:authUser.role==="admin" },
        ].map(({ label, allowed }) => (
          <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${t.progressBg}` }}>
            <span style={S({ fontSize:13, color:t.textSecondary })}>{label}</span>
            <span style={{ fontSize:12, fontWeight:700, color: allowed ? "#059669" : t.textMuted }}>{allowed ? "✓ Allowed" : "✗ Restricted"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Root App ───────────────────────────────────────────────── */
export default function App() {
  const [authUser, setAuthUser]   = useState(null);
  const [dark, setDark]           = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [transactions, setTx]     = useState(initialTx);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNotifSettings, setShowNotifSettings] = useState(false);
  const [alerts, setAlerts]       = useState([]);
  const [limits, setLimits]       = useState({ singleExpense:5000, monthlyExpense:20000, singleWithdrawal:10000 });
  const alertQueue = useRef([]);

  const t = themes[dark ? "dark" : "light"];
  const isAdmin = authUser?.role === "admin";

  // Check monthly expense total against limit
  useEffect(() => {
    const totalExpenses = transactions.filter(tx=>tx.type==="EXPENSE").reduce((a,tx)=>a+Math.abs(tx.amount),0);
    if (totalExpenses >= limits.monthlyExpense) {
      triggerAlert({
        title:"Monthly Expense Limit Reached!",
        message:`Your total expenses ($${totalExpenses.toLocaleString()}) have reached the monthly limit of $${limits.monthlyExpense.toLocaleString()}.`,
        type:"danger",
      });
    } else if (totalExpenses >= limits.monthlyExpense * 0.8) {
      triggerAlert({
        title:"Approaching Monthly Limit",
        message:`You've used ${Math.round((totalExpenses/limits.monthlyExpense)*100)}% of your $${limits.monthlyExpense.toLocaleString()} monthly expense budget.`,
        type:"warning",
      });
    }
  }, [transactions, limits]);

  const triggerAlert = (alert) => {
    setAlerts(prev => {
      const exists = prev.find(a => a.title === alert.title);
      if (exists) return prev;
      return [...prev, { ...alert, id: Date.now() }];
    });
  };

  const dismissAlert = () => {
    setAlerts(prev => prev.slice(1));
  };

  const handleAddTx = (tx) => {
    setTx(prev => [tx, ...prev]);
    // Check single expense limit
    if (tx.type === "EXPENSE" && Math.abs(tx.amount) > limits.singleExpense) {
      setTimeout(() => triggerAlert({
        title:"Single Expense Limit Exceeded!",
        message:`"${tx.desc}" ($${Math.abs(tx.amount).toLocaleString()}) exceeded your single expense limit of $${limits.singleExpense.toLocaleString()}.`,
        type:"danger",
      }), 300);
    }
    // Check single withdrawal
    if (tx.type === "EXPENSE" && Math.abs(tx.amount) > limits.singleWithdrawal) {
      setTimeout(() => triggerAlert({
        title:"High Withdrawal Detected",
        message:`Withdrawal of $${Math.abs(tx.amount).toLocaleString()} exceeded your withdrawal alert threshold of $${limits.singleWithdrawal.toLocaleString()}.`,
        type:"warning",
      }), 800);
    }
  };

  if (!authUser) return <AuthScreen onLogin={setAuthUser}/>;

  const openAdd = () => {
    if (!isAdmin) return;
    setShowAddModal(true);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: 'Inter', sans-serif; }
        input, select { font-family: 'Inter', sans-serif; }
        input::placeholder { color: ${t.textMuted}; opacity: 1; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: ${t.bg}; }
        ::-webkit-scrollbar-thumb { background: ${t.progressBg}; border-radius: 4px; }
        select option { background: ${t.card}; color: ${t.textPrimary}; }
      `}</style>

      <AlertPopup t={t} alerts={alerts} onDismiss={dismissAlert}/>

      {showAddModal && isAdmin && (
        <AddTxModal t={t} onClose={()=>setShowAddModal(false)} onAdd={handleAddTx}/>
      )}

      {showNotifSettings && isAdmin && (
        <NotifSettingsModal t={t} limits={limits} onClose={()=>setShowNotifSettings(false)} onSave={setLimits}/>
      )}

      <Shell
        t={t} dark={dark} setDark={setDark}
        activeNav={activeNav} setActiveNav={setActiveNav}
        authUser={authUser}
        onLogout={() => { setAuthUser(null); setActiveNav("Dashboard"); setTx(initialTx); setAlerts([]); }}
        notifCount={alerts.length}
        onBellClick={() => alerts.length > 0 ? setAlerts([]) : isAdmin && setShowNotifSettings(true)}
      >
        {activeNav==="Dashboard"    && <Dashboard    t={t} dark={dark} transactions={transactions}/>}
        {activeNav==="Transactions" && <Transactions t={t} transactions={transactions} isAdmin={isAdmin} onAdd={openAdd}/>}
        {activeNav==="Insights"     && <Insights     t={t} dark={dark} transactions={transactions} isAdmin={isAdmin} onAdd={openAdd}/>}
        {activeNav==="Settings"     && <Settings     t={t} dark={dark} authUser={authUser} limits={limits} onOpenNotifSettings={()=>isAdmin&&setShowNotifSettings(true)} transactions={transactions}/>}
      </Shell>
    </>
  );
}