import { useState } from "react";

const FLAVORS = [
  { id: "choco",  name: "Choco Forest",  emoji: "🍫" },
  { id: "berry",  name: "Mixed Berry",   emoji: "🫐" },
  { id: "banana", name: "Pink Banana",   emoji: "🍌" },
  { id: "milky",  name: "Milky Dew",     emoji: "🥛" },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    duration: "2 Weeks",
    bottles: 12,
    price: 348000,
    perBottle: 29000,
    sessions: ["Minggu Pertama Senin","Minggu Pertama Kamis","Minggu Kedua Senin","Minggu Kedua Kamis"],
    tag: null,
  },
  {
    id: "performance",
    name: "Performance",
    duration: "1 Month",
    bottles: 24,
    price: 648000,
    perBottle: 27000,
    sessions: ["Minggu Pertama Senin","Minggu Pertama Kamis","Minggu Kedua Senin","Minggu Kedua Kamis","Minggu Ketiga Senin","Minggu Ketiga Kamis","Minggu Keempat Senin","Minggu Keempat Kamis"],
    tag: "Best Value ⭐",
  },
];

const WINDOWS = [
  { id: "early",     label: "Early",     time: "07.00–09.00", emoji: "🕖" },
  { id: "morning",   label: "Morning",   time: "09.00–12.00", emoji: "☀️" },
  { id: "afternoon", label: "Afternoon", time: "12.00–15.00", emoji: "🌤" },
  { id: "evening",   label: "Evening",   time: "15.00–18.00", emoji: "🌙" },
];

const WA_NUMBER = "6287835756945";
const BANK_NAME = "BCA";
const BANK_ACCOUNT = "0155 2890 88";
const BANK_HOLDER = "Muhammad Irfan";

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function initFlavors() {
  const obj = {};
  FLAVORS.forEach(f => { obj[f.id] = 0; });
  return obj;
}

const TOTAL_PER_SESSION = 3;

// ── STEP INDICATOR ────────────────────────────────────────────────────────────
function StepBar({ step }) {
  const steps = ["Info","Plan","Delivery","Flavors","Confirm"];
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:0, marginBottom:32 }}>
      {steps.map((s, i) => {
        const active = i + 1 === step;
        const done   = i + 1 < step;
        return (
          <div key={s} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{
                width:30, height:30, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:700,
                background: done ? "#22c55e" : active ? "#fff" : "#27272a",
                color:       done ? "#fff"    : active ? "#09090b" : "#52525b",
                border:      active ? "2px solid #fff" : "2px solid transparent",
                transition:"all 0.3s",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize:9, color: active ? "#fff" : done ? "#22c55e" : "#52525b", fontWeight: active ? 700 : 400, letterSpacing:0.5 }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ width:24, height:2, background: done ? "#22c55e" : "#27272a", margin:"0 2px 16px", transition:"all 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── FLAVOR PICKER FOR ONE SESSION ─────────────────────────────────────────────
function SessionPicker({ session, flavors, onChange }) {
  const total = Object.values(flavors).reduce((a, b) => a + b, 0);
  const remaining = TOTAL_PER_SESSION - total;

  const adjust = (id, delta) => {
    const next = { ...flavors };
    const newVal = (next[id] || 0) + delta;
    if (newVal < 0) return;
    const newTotal = total - (next[id] || 0) + newVal;
    if (newTotal > TOTAL_PER_SESSION) return;
    next[id] = newVal;
    onChange(next);
  };

  return (
    <div style={{ background:"#18181b", borderRadius:14, padding:"16px", marginBottom:12, border:"1px solid #27272a" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
        <span style={{ fontSize:13, fontWeight:700, color:"#f4f4f5" }}>{session}</span>
        <span style={{
          fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20,
          background: remaining === 0 ? "#22c55e22" : "#27272a",
          color: remaining === 0 ? "#22c55e" : "#71717a"
        }}>
          {remaining === 0 ? "✓ Full (3/3)" : `${total}/3 bottles`}
        </span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {FLAVORS.map(f => (
          <div key={f.id} style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            background:"#09090b", borderRadius:10, padding:"10px 14px",
            border: flavors[f.id] > 0 ? "1px solid #6366f155" : "1px solid #27272a"
          }}>
            <span style={{ fontSize:13, color:"#a1a1aa", fontWeight:500 }}>{f.name}</span>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <button onClick={() => adjust(f.id, -1)}
                style={{ width:26, height:26, borderRadius:"50%", border:"1px solid #3f3f46", background:"#27272a", color:"#f4f4f5", cursor:"pointer", fontSize:16, lineHeight:1, display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
              <span style={{ width:20, textAlign:"center", fontSize:14, fontWeight:700, color: flavors[f.id] > 0 ? "#fff" : "#52525b" }}>{flavors[f.id]}</span>
              <button onClick={() => adjust(f.id, 1)}
                disabled={remaining === 0}
                style={{ width:26, height:26, borderRadius:"50%", border:"1px solid #3f3f46", background: remaining === 0 ? "#1a1a1a" : "#27272a", color: remaining === 0 ? "#3f3f46" : "#f4f4f5", cursor: remaining === 0 ? "not-allowed" : "pointer", fontSize:16, lineHeight:1, display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep]   = useState(1);
  const [info, setInfo]   = useState({ name:"", phone:"", email:"", address:"", maps:"" });
  const [plan, setPlan]   = useState(null);
  const [window_, setWindow] = useState(null);
  const [sessionFlavors, setSessionFlavors] = useState({});
  const [errors, setErrors] = useState({});

  // Init session flavors when plan selected
  const selectPlan = (p) => {
    setPlan(p);
    const sf = {};
    p.sessions.forEach(s => { sf[s] = initFlavors(); });
    setSessionFlavors(sf);
  };

  const updateSession = (session, flavors) => {
    setSessionFlavors(prev => ({ ...prev, [session]: flavors }));
  };

  // Validation
  const validateStep1 = () => {
    const e = {};
    if (!info.name.trim())    e.name    = "Nama wajib diisi";
    if (!info.phone.trim())   e.phone   = "Nomor HP wajib diisi";
    if (!info.email.trim())   e.email   = "Email wajib diisi";
    if (!info.address.trim()) e.address = "Alamat wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const allSessionsFull = () => {
    if (!plan) return false;
    return plan.sessions.every(s => {
      const f = sessionFlavors[s] || {};
      return Object.values(f).reduce((a,b)=>a+b,0) === TOTAL_PER_SESSION;
    });
  };

  // Build WA message
  const buildMessage = () => {
    const p = plan;
    const w = WINDOWS.find(w => w.id === window_);
    let msg = `ORDER FITFOCUS\n\n`;
    msg += `DATA DIRI\n`;
    msg += `Nama: ${info.name}\n`;
    msg += `No HP: ${info.phone}\n`;
    msg += `Email: ${info.email}\n`;
    msg += `Alamat: ${info.address}\n`;
    if (info.maps) msg += `Maps: ${info.maps}\n`;
    msg += `\nPLAN: ${p.name} - ${p.duration} (${p.bottles} Bottles)\n`;
    msg += `DELIVERY WINDOW: ${w.label} ${w.time}\n\n`;
    msg += `PILIHAN RASA\n`;
    p.sessions.forEach(s => {
      const f = sessionFlavors[s] || {};
      const picks = FLAVORS.filter(fl => f[fl.id] > 0).map(fl => `${fl.name} x${f[fl.id]}`).join(", ");
      msg += `${s}: ${picks}\n`;
    });
    msg += `\nTOTAL: ${formatRp(p.price)}\n`;
    msg += `\nPembayaran via transfer:\n`;
    msg += `${BANK_NAME} - ${BANK_ACCOUNT}\n`;
    msg += `a.n ${BANK_HOLDER}\n`;
    msg += `\nMohon konfirmasi setelah transfer.`;
    return encodeURIComponent(msg);
  };

  const submitOrder = () => {
    const msg = buildMessage();
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
  };

  // ── RENDER ────────────────────────────────────────────────────────────────
  const base = {
    minHeight:"100vh", background:"#09090b", color:"#f4f4f5",
    fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display:"flex", flexDirection:"column", alignItems:"center",
    padding:"0 0 80px",
  };

  const card = {
    width:"100%", maxWidth:480, padding:"0 20px",
  };

  const input = (hasErr) => ({
    width:"100%", background:"#18181b", border:`1px solid ${hasErr?"#ef4444":"#27272a"}`,
    borderRadius:10, padding:"12px 14px", color:"#f4f4f5", fontSize:14,
    outline:"none", boxSizing:"border-box", fontFamily:"inherit",
  });

  const label = { fontSize:12, color:"#71717a", fontWeight:600, marginBottom:4, display:"block", letterSpacing:0.5 };

  const btnPrimary = (disabled=false) => ({
    width:"100%", padding:"14px", borderRadius:12, border:"none",
    background: disabled ? "#27272a" : "linear-gradient(135deg,#6366f1,#818cf8)",
    color: disabled ? "#52525b" : "#fff",
    fontSize:15, fontWeight:700, cursor: disabled ? "not-allowed" : "pointer",
    marginTop:8, fontFamily:"inherit",
  });

  return (
    <div style={base}>
      {/* Header */}
      <div style={{ width:"100%", background:"#09090b", borderBottom:"1px solid #18181b", padding:"20px 20px 0", display:"flex", flexDirection:"column", alignItems:"center", marginBottom:28 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <span style={{ fontSize:20, fontWeight:900, letterSpacing:"-0.5px" }}>FitFocus</span>
          <span style={{ fontSize:10, color:"#6366f1", fontWeight:700, letterSpacing:1 }}>SUBSCRIPTION</span>
        </div>
        <p style={{ fontSize:12, color:"#52525b", margin:"0 0 20px" }}>Fuel your training. We handle the rest.</p>
        <StepBar step={step} />
      </div>

      <div style={card}>

        {/* ── STEP 1: INFO ── */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 4px" }}>Data Diri</h2>
            <p style={{ fontSize:13, color:"#71717a", margin:"0 0 24px" }}>Please complete your details below.</p>

            {[
              { key:"name",    label:"Nama Lengkap",   placeholder:"Rizky Pratama",          type:"text" },
              { key:"phone",   label:"Nomor HP / WA",  placeholder:"0812 xxxx xxxx",          type:"tel"  },
              { key:"email",   label:"Email",           placeholder:"rizky@email.com",          type:"email"},
            ].map(f => (
              <div key={f.key} style={{ marginBottom:16 }}>
                <label style={label}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={info[f.key]}
                  onChange={e => setInfo(p=>({...p,[f.key]:e.target.value}))}
                  style={input(errors[f.key])} />
                {errors[f.key] && <span style={{ fontSize:11, color:"#ef4444", marginTop:4, display:"block" }}>{errors[f.key]}</span>}
              </div>
            ))}

            <div style={{ marginBottom:16 }}>
              <label style={label}>Alamat Pengiriman</label>
              <textarea placeholder="Jl. Contoh No. 12, RT 01/RW 02, Kelurahan, Kecamatan, Kota"
                value={info.address} rows={3}
                onChange={e => setInfo(p=>({...p,address:e.target.value}))}
                style={{ ...input(errors.address), resize:"none" }} />
              {errors.address && <span style={{ fontSize:11, color:"#ef4444", marginTop:4, display:"block" }}>{errors.address}</span>}
            </div>

            <div style={{ marginBottom:24 }}>
              <label style={label}>Link Google Maps <span style={{ color:"#52525b", fontWeight:400 }}>(opsional)</span></label>
              <input type="url" placeholder="Paste link maps lo di sini..."
                value={info.maps} onChange={e => setInfo(p=>({...p,maps:e.target.value}))}
                style={input(false)} />
              <span style={{ fontSize:10, color:"#52525b", marginTop:4, display:"block" }}>Buka Google Maps → Share → Copy link</span>
            </div>

            <button style={btnPrimary()} onClick={() => { if(validateStep1()) setStep(2); }}>
              Lanjut →
            </button>
          </div>
        )}

        {/* ── STEP 2: PLAN ── */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 4px" }}>Pilih Plan</h2>
            <p style={{ fontSize:13, color:"#71717a", margin:"0 0 24px" }}>Pilih sesuai kebutuhan lo</p>

            {PLANS.map(p => (
              <div key={p.id} onClick={() => selectPlan(p)}
                style={{
                  borderRadius:16, padding:"20px", marginBottom:14, cursor:"pointer",
                  border: plan?.id === p.id ? "2px solid #6366f1" : "1px solid #27272a",
                  background: plan?.id === p.id ? "#6366f111" : "#18181b",
                  transition:"all 0.2s", position:"relative",
                }}>
                {p.tag && (
                  <div style={{ position:"absolute", top:-10, right:16, background:"#6366f1", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{p.tag}</div>
                )}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                  <div>
                    <div style={{ fontSize:17, fontWeight:800 }}>{p.name}</div>
                    <div style={{ fontSize:12, color:"#71717a" }}>{p.duration} · {p.bottles} Bottles</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:20, fontWeight:900, color: plan?.id===p.id?"#818cf8":"#f4f4f5" }}>{formatRp(p.price)}</div>
                    <div style={{ fontSize:11, color:"#52525b" }}>Rp{p.perBottle.toLocaleString("id-ID")}/bottle</div>
                  </div>
                </div>
                <div style={{ borderTop:"1px solid #27272a", paddingTop:10, display:"grid", gridTemplateColumns:"1fr 1fr", gap:4 }}>
                  {["Free Delivery","3 bottles/sesi","Pilih rasa","Delivery window"].map(f => (
                    <div key={f} style={{ fontSize:11, color:"#71717a" }}>✓ {f}</div>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ display:"flex", gap:10, marginTop:8 }}>
              <button onClick={()=>setStep(1)} style={{ ...btnPrimary(), background:"#18181b", border:"1px solid #27272a", color:"#a1a1aa", width:"auto", padding:"14px 20px" }}>← Back</button>
              <button onClick={()=>{ if(plan) setStep(3); }} style={{ ...btnPrimary(!plan), flex:1 }}>Lanjut →</button>
            </div>
          </div>
        )}

        {/* ── STEP 3: DELIVERY WINDOW ── */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 4px" }}>Delivery Window</h2>
            <p style={{ fontSize:13, color:"#71717a", margin:"0 0 24px" }}>When would you like your order delivered?</p>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 }}>
              {WINDOWS.map(w => (
                <div key={w.id} onClick={() => setWindow(w.id)}
                  style={{
                    borderRadius:14, padding:"18px 14px", textAlign:"center", cursor:"pointer",
                    border: window_ === w.id ? "2px solid #6366f1" : "1px solid #27272a",
                    background: window_ === w.id ? "#6366f111" : "#18181b",
                    transition:"all 0.2s",
                  }}>
                  <div style={{ fontSize:26, marginBottom:6 }}>{w.emoji}</div>
                  <div style={{ fontSize:13, fontWeight:700, marginBottom:2 }}>{w.label}</div>
                  <div style={{ fontSize:11, color:"#71717a" }}>{w.time}</div>
                </div>
              ))}
            </div>

            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ ...btnPrimary(), background:"#18181b", border:"1px solid #27272a", color:"#a1a1aa", width:"auto", padding:"14px 20px" }}>← Back</button>
              <button onClick={()=>{ if(window_) setStep(4); }} style={{ ...btnPrimary(!window_), flex:1 }}>Lanjut →</button>
            </div>
          </div>
        )}

        {/* ── STEP 4: FLAVORS ── */}
        {step === 4 && plan && (
          <div>
            <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 4px" }}>Pilih Rasa</h2>
            <p style={{ fontSize:13, color:"#71717a", margin:"0 0 6px" }}>3 bottles per sesi — bebas mix rasa</p>
            <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
              {FLAVORS.map(f => (
                <span key={f.id} style={{ fontSize:11, background:"#18181b", border:"1px solid #27272a", borderRadius:20, padding:"3px 10px", color:"#71717a" }}>{f.emoji} {f.name}</span>
              ))}
            </div>

            {plan.sessions.map(s => (
              <SessionPicker key={s} session={s}
                flavors={sessionFlavors[s] || initFlavors()}
                onChange={f => updateSession(s, f)} />
            ))}

            {!allSessionsFull() && (
              <div style={{ background:"#f9731622", border:"1px solid #f9731633", borderRadius:10, padding:"10px 14px", fontSize:12, color:"#f97316", marginBottom:12 }}>
                ⚠️ Isi semua sesi dulu ya — tiap sesi harus 3 bottles
              </div>
            )}

            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(3)} style={{ ...btnPrimary(), background:"#18181b", border:"1px solid #27272a", color:"#a1a1aa", width:"auto", padding:"14px 20px" }}>← Back</button>
              <button onClick={()=>{ if(allSessionsFull()) setStep(5); }} style={{ ...btnPrimary(!allSessionsFull()), flex:1 }}>Review Order →</button>
            </div>
          </div>
        )}

        {/* ── STEP 5: CONFIRM ── */}
        {step === 5 && plan && (
          <div>
            <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 4px" }}>Konfirmasi Order</h2>
            <p style={{ fontSize:13, color:"#71717a", margin:"0 0 20px" }}>Review your order before confirming.</p>

            {/* Summary card */}
            <div style={{ background:"#18181b", borderRadius:16, padding:"18px", marginBottom:14, border:"1px solid #27272a" }}>
              <div style={{ fontSize:11, color:"#6366f1", fontWeight:700, letterSpacing:1, marginBottom:10 }}>DATA DIRI</div>
              {[["Nama",info.name],["No HP",info.phone],["Email",info.email],["Alamat",info.address],info.maps&&["Maps",info.maps]].filter(Boolean).map(([k,v])=>(
                <div key={k} style={{ display:"flex", gap:8, marginBottom:5 }}>
                  <span style={{ fontSize:12, color:"#52525b", minWidth:50 }}>{k}</span>
                  <span style={{ fontSize:12, color:"#a1a1aa", wordBreak:"break-all" }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ background:"#18181b", borderRadius:16, padding:"18px", marginBottom:14, border:"1px solid #27272a" }}>
              <div style={{ fontSize:11, color:"#6366f1", fontWeight:700, letterSpacing:1, marginBottom:10 }}>PLAN</div>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <span style={{ fontSize:14, fontWeight:700 }}>{plan.name}</span>
                <span style={{ fontSize:14, fontWeight:700, color:"#818cf8" }}>{formatRp(plan.price)}</span>
              </div>
              <div style={{ fontSize:12, color:"#52525b" }}>{plan.duration} · {plan.bottles} bottles</div>
              <div style={{ fontSize:12, color:"#71717a", marginTop:4 }}>
                {(() => { const w = WINDOWS.find(w=>w.id===window_); return `${w.label} ${w.time}`; })()}
              </div>
            </div>

            <div style={{ background:"#18181b", borderRadius:16, padding:"18px", marginBottom:14, border:"1px solid #27272a" }}>
              <div style={{ fontSize:11, color:"#6366f1", fontWeight:700, letterSpacing:1, marginBottom:10 }}>RASA PER SESI</div>
              {plan.sessions.map(s => {
                const f = sessionFlavors[s] || {};
                const picks = FLAVORS.filter(fl=>f[fl.id]>0).map(fl=>`${fl.name} x${f[fl.id]}`).join(", ");
                return (
                  <div key={s} style={{ display:"flex", justifyContent:"space-between", marginBottom:6, flexWrap:"wrap", gap:4 }}>
                    <span style={{ fontSize:12, color:"#52525b", minWidth:70 }}>{s}</span>
                    <span style={{ fontSize:12, color:"#a1a1aa" }}>{picks}</span>
                  </div>
                );
              })}
            </div>

            {/* Payment info */}
            <div style={{ background:"linear-gradient(135deg,#22c55e11,#6366f111)", borderRadius:16, padding:"18px", marginBottom:20, border:"1px solid #22c55e33" }}>
              <div style={{ fontSize:11, color:"#22c55e", fontWeight:700, letterSpacing:1, marginBottom:10 }}>PEMBAYARAN</div>
              <div style={{ fontSize:22, fontWeight:900, color:"#f4f4f5", marginBottom:8 }}>{formatRp(plan.price)}</div>
              <div style={{ background:"#09090b", borderRadius:10, padding:"12px 14px" }}>
                <div style={{ fontSize:12, color:"#52525b", marginBottom:4 }}>Transfer ke:</div>
                <div style={{ fontSize:15, fontWeight:800, color:"#f4f4f5" }}>{BANK_NAME} – {BANK_ACCOUNT}</div>
                <div style={{ fontSize:12, color:"#71717a" }}>a.n {BANK_HOLDER}</div>
              </div>
              <div style={{ fontSize:11, color:"#71717a", marginTop:10 }}>
                Konfirmasi via WhatsApp setelah transfer.
              </div>
            </div>

            {/* WA button */}
            <button onClick={submitOrder}
              style={{ width:"100%", padding:"16px", borderRadius:14, border:"none",
                background:"linear-gradient(135deg,#25D366,#128C7E)",
                color:"#fff", fontSize:16, fontWeight:800, cursor:"pointer",
                display:"flex", alignItems:"center", justifyContent:"center", gap:10,
                fontFamily:"inherit", boxShadow:"0 4px 20px #25D36644" }}>
              Kirim Order via WhatsApp
            </button>
            <p style={{ fontSize:11, color:"#52525b", textAlign:"center", marginTop:8 }}>
              WhatsApp will open with your order details — just press Send.
            </p>

            <button onClick={()=>setStep(4)} style={{ ...btnPrimary(), background:"transparent", border:"none", color:"#52525b", marginTop:4, fontSize:13 }}>← Edit Order</button>
          </div>
        )}

      </div>
    </div>
  );
}
