import { useState, useEffect, useRef } from 'react';
import './App.css';

const API_BASE = '';

async function api(method, path, body, token) {
  const h = { 'Content-Type': 'application/json' };
  if (token) h['Authorization'] = `Bearer ${token}`;
  const r = await fetch(API_BASE + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(await r.text() || `Error ${r.status}`);
  if (r.status === 204) return null;
  const ct = r.headers.get('content-type') || '';
  return ct.includes('application/json') ? r.json() : r.text();
}

function decodeAdmin(t) {
  try { const p = JSON.parse(atob(t.split('.')[1])); return p.role === 'ROLE_ADMIN' || p.authorities?.includes('ROLE_ADMIN'); } catch { return false; }
}

// ── Icons ────────────────────────────────────────────────────────────
const EyeOn = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const EyeOff = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.06-5.94M9.9 4.24A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
const SearchIco = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2b2e38" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const PlusIco = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>;

// ── Background Scene ─────────────────────────────────────────────────
function MorningForestScene() {
  return (
    <svg className="bg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c5e89d" />
          <stop offset="60%" stopColor="#91cc66" />
          <stop offset="100%" stopColor="#5a9638" />
        </linearGradient>
      </defs>
      
      {/* Sky Background */}
      <rect width="1440" height="900" fill="url(#skyGrad)"/>
      
      {/* Distant Hills */}
      <path d="M0 450 Q300 350 720 450 T1440 400 L1440 900 L0 900 Z" fill="#75b04a" opacity="0.5"/>
      <path d="M-100 500 Q200 400 600 550 T1500 450 L1500 900 L-100 900 Z" fill="#5a9638" opacity="0.6"/>
      
      {/* Birds */}
      <path d="M1100 220 Q1115 205 1135 215 Q1115 220 1100 235 Q1120 220 1135 215 Z" fill="#1e2126" opacity="0.8"/>
      <path d="M1150 250 Q1160 240 1175 245 Q1160 250 1150 260 Q1165 250 1175 245 Z" fill="#1e2126" opacity="0.8"/>
      
      {/* Sharp Silhouette Pine Trees */}
      <path d="M0 550 L30 480 L60 550 L90 450 L130 580 L170 420 L210 570 L250 490 L290 590 L340 410 L390 600 L440 470 L480 610 L530 430 L580 590 L630 460 L680 620 L730 420 L780 610 L830 480 L880 630 L930 440 L980 620 L1030 490 L1080 640 L1130 460 L1180 650 L1230 490 L1280 660 L1330 470 L1380 670 L1440 500 L1440 900 L0 900 Z" fill="#181a1f"/>
      
      {/* Deepest Foreground Base */}
      <rect x="0" y="650" width="1440" height="250" fill="#181a1f"/>
    </svg>
  );
}

// ── Auth Screen ──────────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setLoading(true);
    try {
      if (mode === 'login') {
        const token = await api('POST', '/auth/login', { username, password });
        if (!token) throw new Error('Failed to get token');
        onAuth(String(token), username);
      } else {
        await api('POST', '/auth/register', { username, password });
        setMode('login'); setErr('✓ Registered! Sign in.');
      }
    } catch(e) { setErr(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="app-wrap">
      <MorningForestScene />
      <div className="auth-content-overlay">
        <div className="auth-card-glass">
          <h1>{mode === 'login' ? 'Welcome Back' : 'Join Tasky'}</h1>
          <p>Organize your day seamlessly.</p>
          <form onSubmit={submit} className="form-card">
            <div className="input-grp">
              <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required autoFocus/>
            </div>
            <div className="input-grp">
              <input type={showPw?'text':'password'} placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
              <button type="button" className="eye-btn" onClick={()=>setShowPw(!showPw)}>{showPw?<EyeOff/>:<EyeOn/>}</button>
            </div>
            {err && <div className={`err-msg ${err.includes('✓')?'success':''}`}>{err}</div>}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? <span className="spinner"/> : (mode==='login'?'Sign In':'Create Account')}
            </button>
          </form>
          <div className="auth-toggle">
            <button onClick={()=>{setMode(mode==='login'?'register':'login');setErr('');}}>
              {mode==='login'?"Don't have an account? Register":"Already have an account? Log in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────
export default function App() {
  const [token, setToken] = useState(()=>localStorage.getItem('tt'));
  const [user, setUser] = useState(()=>localStorage.getItem('tu')||'');
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const onAuth = (t, u) => {
    localStorage.setItem('tt',t); localStorage.setItem('tu',u);
    setToken(t); setUser(u);
  };
  
  const logout = () => {
    localStorage.removeItem('tt'); localStorage.removeItem('tu');
    setToken(null); setUser(''); setTodos([]);
  };

  useEffect(() => {
    if(token) {
      api('GET','/todo',null,token).then(d=>setTodos(d||[])).catch(console.error);
    }
  }, [token]);

  const toggle = async (t) => {
    try {
      const currentlyDone = t.completed || t.isCompleted;
      const u = await api('PUT','/todo/update',{
        id: t.id, 
        title: t.title, 
        completed: !currentlyDone, 
        isCompleted: !currentlyDone
      }, token);
      setTodos(p=>p.map(x=>x.id===t.id ? u : x));
    } catch(e) { alert(e.message); }
  };

  const del = async (id) => {
    if(!confirm('Delete task?')) return;
    try { await api('DELETE',`/todo/delete/${id}`,null,token); setTodos(p=>p.filter(x=>x.id!==id)); } catch(e){}
  };

  const save = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title');
    const isCompleted = fd.get('done') === 'on';
    
    try {
      if(editing) {
        const u = await api('PUT','/todo/update',{id:editing.id,title,completed:isCompleted,isCompleted},token);
        setTodos(p=>p.map(x=>x.id===editing.id?u:x));
      } else {
        const c = await api('POST','/todo/create',{title,completed:false,isCompleted:false},token);
        setTodos(p=>[c,...p]);
      }
      setModal(false); setEditing(null);
    } catch(e) { alert(e.message); }
  };

  if(!token) return <AuthScreen onAuth={onAuth}/>;

  const doneCount = todos.filter(t=>t.completed || t.isCompleted).length;
  const activeCount = todos.length - doneCount;

  const filtered = todos.filter(t=>{
    if(!t.title.toLowerCase().includes(search.toLowerCase())) return false;
    const isDone = t.completed || t.isCompleted;
    if(filter==='active') return !isDone;
    if(filter==='done') return isDone;
    return true;
  });

  return (
    <div className="app-wrap">
      <MorningForestScene />
      
      <div className="main-scroll-layer">
        
        {/* Search Bar Area */}
        <div className="top-search-area">
          <div className="search-bar">
            <input placeholder="Search for task ..." value={search} onChange={e=>setSearch(e.target.value)}/>
            <button className="search-btn"><SearchIco/></button>
          </div>
        </div>

        {/* Categories Row */}
        <div className="categories-row">
          <button className={`cat-card ${filter==='all'?'active':''}`} onClick={()=>setFilter('all')}>
            <div className="cat-icon-container">
              <span className="cat-icon-emoji">📋</span>
            </div>
            <span className="cat-name">All Tasks</span>
            <span className="badge teal-badge">{todos.length}</span>
          </button>
          
          <button className={`cat-card ${filter==='active'?'active':''}`} onClick={()=>setFilter('active')}>
            <div className="cat-icon-container">
              <span className="cat-icon-emoji">⚡</span>
            </div>
            <span className="cat-name">Active Tasks</span>
            <span className="badge gold-badge">{activeCount}</span>
          </button>
          
          <button className={`cat-card ${filter==='done'?'active':''}`} onClick={()=>setFilter('done')}>
            <div className="cat-icon-container">
              <span className="cat-icon-emoji">✅</span>
            </div>
            <span className="cat-name">Completed</span>
            <span className="badge white-badge">{doneCount}</span>
          </button>
        </div>

        {/* Glass Tasks Container */}
        <div className="tasks-glass-panel">
          <h3 className="panel-title">Your Tasks</h3>
          <div className="task-list">
            {filtered.map(t=>{
              const isDone = t.completed || t.isCompleted;
              return (
              <div key={t.id} className={`task-row ${isDone?'done':''}`}>
                <button className="chk-box-btn" onClick={()=>toggle(t)}>
                  {isDone && <div className="chk-inner-mark"></div>}
                </button>
                <div className="task-info">
                  <span className="t-title">{t.title}</span>
                </div>
                <div className="task-actions">
                  <button className="act-btn" onClick={()=>{setEditing(t);setModal(true);}}>✎</button>
                  <button className="act-btn del" onClick={()=>del(t.id)}>🗑</button>
                </div>
              </div>
              );
            })}
            {filtered.length===0 && <div className="empty-state">No tasks found in this view</div>}
          </div>
        </div>

      </div>

      {/* Floating Bottom Dock */}
      <nav className="dock-nav">
        <div className="dock-inner">
          <button className="dock-item active">
            <span className="icon">🦅</span>
            <span className="label">Dashboard</span>
          </button>
          <button className="dock-item">
            <span className="icon">🏕</span>
            <span className="label">Projects</span>
          </button>
          
          <div className="dock-spacer"></div>
          
          <button className="dock-item">
            <span className="icon">🔥</span>
            <span className="label">Activity</span>
          </button>
          <button className="dock-item text-red" onClick={logout}>
            <span className="icon">🌑</span>
            <span className="label">Logout</span>
          </button>
        </div>
        
        {/* Floating Add Button overlapping the dock */}
        <button className="fab-add" onClick={()=>{setEditing(null);setModal(true);}}>
          <PlusIco />
        </button>
      </nav>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(false)}>
          <div className="modal-content" onClick={e=>e.stopPropagation()}>
            <h3>{editing?'Edit Task':'New Task'}</h3>
            <form onSubmit={save}>
              <input name="title" defaultValue={editing?.title} placeholder="Task title" required autoFocus/>
              {editing && (
                <label className="checkbox-lbl">
                  <input type="checkbox" name="done" defaultChecked={editing.completed || editing.isCompleted}/>
                  Mark as completed
                </label>
              )}
              <div className="modal-btns">
                <button type="button" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
