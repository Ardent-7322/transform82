import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import { Activity, Apple, CalendarDays, Check, ChevronLeft, ChevronRight, Cloud, CloudOff, Dumbbell, Droplets, Flame, LogOut, Moon, Save, TrendingUp, Utensils, Weight, Plus, Minus, Menu, X, BarChart3 } from 'lucide-react';
import './styles.css';

const START = '2026-12-15';
const END = '2027-03-07';
const CALORIES = 2550;
const PROTEIN = 110;
const WATER_GOAL = 3000;
const supabaseUrl = (() => { try { return new URL(import.meta.env.VITE_SUPABASE_URL.trim()).origin; } catch { return ''; } })();
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const mealPlan = [
  { id: 'pre', time: '6:00 AM', name: 'Pre-workout', items: ['1 banana', 'Water (250 ml)'], note: 'Light fuel before training' },
  { id: 'breakfast', time: '8:00 AM', name: 'Post-workout breakfast', items: ['Oats – 60 g', 'Milk – 300 ml', '1 banana', '2 whole eggs OR paneer', 'Peanuts – 10 g'], note: 'Protein + carbohydrates' },
  { id: 'lunch', time: '1:00 PM', name: 'Lunch', items: ['3 rotis (90 g atta total)', 'Cooked rice – 150 g', 'Dal – 50 g dry weight', 'Curd – 150 g', 'Sabzi – 150 g', 'Ghee – 5 g'], note: 'Home-style balanced meal' },
  { id: 'snack', time: '5:00 PM', name: 'Evening snack', items: ['Roasted chana – 40 g', 'Milk – 250 ml', 'Peanuts – 15 g'], note: 'Easy calorie and protein top-up' },
  { id: 'dinner', time: '8:30 PM', name: 'Dinner', items: ['2 rotis (60 g atta total)', 'Paneer – 100 g OR soya chunks – 50 g dry', 'Sabzi – 200 g', 'Cooked rice – 100 g'], note: 'Use chicken occasionally as a protein swap' },
];

const ppl = {
  pushA: { title: 'Push A', subtitle: 'Chest · Shoulders · Triceps', exercises: [['Barbell bench press','3 × 6–10'],['Incline dumbbell press','3 × 8–12'],['Seated shoulder press','2 × 8–12'],['Lateral raises','3 × 12–15'],['Triceps pushdown','3 × 10–15']] },
  pullA: { title: 'Pull A', subtitle: 'Back · Biceps', exercises: [['Lat pulldown','3 × 8–12'],['Barbell row','3 × 8–10'],['Seated cable row','2 × 10–12'],['Face pulls','2 × 12–15'],['Dumbbell curls','3 × 10–12'],['Hammer curls','2 × 10–12']] },
  legsA: { title: 'Legs A', subtitle: 'Quads · Hamstrings · Calves', exercises: [['Squats','3 × 6–10'],['Leg press','3 × 10–12'],['Leg curls','3 × 10–12'],['Leg extensions','2 × 12–15'],['Calf raises','3 × 12–15'],['Plank','3 sets']] },
  pushB: { title: 'Push B', subtitle: 'Chest · Shoulders · Triceps', exercises: [['Incline barbell press','3 × 8–12'],['Machine chest press','3 × 10–12'],['Cable fly','2 × 12–15'],['Lateral raises','3 × 12–15'],['Overhead triceps extension','3 × 10–12']] },
  pullB: { title: 'Pull B', subtitle: 'Back · Biceps · Rear delts', exercises: [['Assisted pull-ups','3 × 8–12'],['Chest-supported row','3 × 8–12'],['Close-grip pulldown','2 × 10–12'],['Reverse pec deck','3 × 12–15'],['Preacher curls','3 × 10–12'],['Hammer curls','2 × 10–12']] },
  legsB: { title: 'Legs B', subtitle: 'Posterior chain · Quads · Calves', exercises: [['Romanian deadlift','3 × 8–10'],['Hack squat','3 × 8–12'],['Bulgarian split squat','2 × 10 each leg'],['Leg curls','3 × 10–12'],['Calf raises','3 × 12–15'],['Hanging knee raises','3 × 12']] },
};
const fullBody = [
  ['Machine chest press','2 × 12'],['Lat pulldown','2 × 12'],['Seated cable row','2 × 12'],['Leg press','2 × 12'],['Dumbbell shoulder press','2 × 12'],['Leg curl','2 × 12'],['Biceps curl','2 × 12'],['Triceps pushdown','2 × 12'],['Plank','2 × 30 sec']
];
const upperA = [['Bench press','3 × 10'],['Lat pulldown','3 × 10'],['Dumbbell shoulder press','2 × 10'],['Seated row','2 × 12'],['Biceps curl','2 × 12'],['Triceps pushdown','2 × 12']];
const lowerA = [['Squats','3 × 10'],['Leg press','3 × 12'],['Leg curl','3 × 12'],['Calf raises','3 × 15'],['Plank','3 sets']];
const upperB = [['Incline dumbbell press','3 × 10'],['Chest-supported row','3 × 10'],['Lateral raises','3 × 15'],['Lat pulldown','2 × 12'],['Hammer curls','2 × 12'],['Overhead triceps extension','2 × 12']];
const lowerB = [['Romanian deadlift','3 × 10'],['Goblet squat','3 × 12'],['Leg extension','3 × 12'],['Leg curl','2 × 12'],['Calf raises','3 × 15']];

const sessions = {'Full Body':{title:'Full Body',subtitle:'Full body session',exercises:fullBody},'Upper A':{title:'Upper A',subtitle:'Upper body',exercises:upperA},'Lower A':{title:'Lower A',subtitle:'Lower body',exercises:lowerA},'Upper B':{title:'Upper B',subtitle:'Upper body',exercises:upperB},'Lower B':{title:'Lower B',subtitle:'Lower body',exercises:lowerB},...Object.fromEntries(Object.values(ppl).map(p=>[p.title,p]))};

function dateAdd(date, days) { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10); }
function daysBetween(a,b) { return Math.round((new Date(`${b}T12:00:00`)-new Date(`${a}T12:00:00`))/86400000); }
function fmt(date) { return new Date(`${date}T12:00:00`).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short',year:'numeric'}); }
function dateRange() { return Array.from({length: daysBetween(START,END)+1},(_,i)=>dateAdd(START,i)); }
function getWorkout(date) {
  const day = daysBetween(START,date)+1;
  const weekday = new Date(`${date}T12:00:00`).getDay(); // Sun 0
  if (day <= 14) return weekday===1||weekday===3||weekday===5 ? {title:'Full Body – Reconditioning',subtitle:'Light technique and movement practice',exercises:fullBody} : {title:weekday===0?'Rest & recovery':'Recovery day',subtitle:'Walking and gentle mobility',exercises:[]};
  if (day <= 28) {
    const map = {1:{title:'Upper A',subtitle:'Upper body',exercises:upperA},2:{title:'Lower A',subtitle:'Lower body',exercises:lowerA},4:{title:'Upper B',subtitle:'Upper body',exercises:upperB},5:{title:'Lower B',subtitle:'Lower body',exercises:lowerB}};
    return map[weekday] || {title:'Rest & recovery',subtitle:'Recovery day',exercises:[]};
  }
  const map = {1:ppl.pushA,2:ppl.pullA,3:ppl.legsA,4:ppl.pushB,5:ppl.pullB,6:ppl.legsB};
  return map[weekday] || {title:'Rest & recovery',subtitle:'Recovery day',exercises:[]};
}
function emptyLog(date) { return { date, meals:{}, exercises:{}, water:0, sleep:'', weight:'', calories:'', protein:'', notes:'' }; }

function App() {
  const [session,setSession] = useState(null);
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [authMode,setAuthMode] = useState('login');
  const [authMessage,setAuthMessage] = useState('');
  const [selectedDate,setSelectedDate] = useState(() => { const t = new Date().toLocaleDateString('en-CA'); return t<START?START:t>END?END:t; });
  const [loadedKey,setLoadedKey] = useState(null);
  const [tick,setTick] = useState(0);
  const [allLogs,setAllLogs] = useState({});
  const [tab,setTab] = useState('today');
  const [status,setStatus] = useState('');
  const [mobileMenu,setMobileMenu] = useState(false);
  const key = session?.user.id || 'local';
  const log = allLogs[selectedDate] || emptyLog(selectedDate);
  const workout = useMemo(()=>sessions[allLogs[selectedDate]?.session]||getWorkout(selectedDate),[selectedDate,allLogs]);
  const dates = useMemo(()=>dateRange(),[]);
  const dayNumber = daysBetween(START,selectedDate)+1;
  const mealDone = mealPlan.filter(m=>log.meals?.[m.id]).length;
  const exerciseDone = workout.exercises.filter((_,i)=>log.exercises?.[String(i)]).length;
  const isRest = workout.exercises.length===0;

  useEffect(()=>{
    if (!supabase) return;
    supabase.auth.getSession().then(({data})=>setSession(data.session));
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,s)=>setSession(s));
    return ()=>subscription.unsubscribe();
  },[]);

  useEffect(()=>{
    const f=()=>setTick(t=>t+1);
    window.addEventListener('online',f); window.addEventListener('focus',f);
    return ()=>{window.removeEventListener('online',f); window.removeEventListener('focus',f);};
  },[]);

  useEffect(()=>{
    const next=read(key);
    if(key!=='local'){
      Object.entries(read('local')).forEach(([d,l])=>{ if(!next[d]) next[d]={...l,dirty:true}; });
      write(key,next); localStorage.removeItem('t82:local');
    }
    setAllLogs(next); setLoadedKey(key); setStatus('');
  },[key]);

  useEffect(()=>{ if(loadedKey===key) write(key,allLogs); },[allLogs,loadedKey]);

  useEffect(()=>{
    if (!session || loadedKey!==key) return;
    let active = true;
    supabase.from('daily_logs').select('log_date,data').eq('user_id',key).gte('log_date',START).lte('log_date',END)
      .then(({data,error})=>{
        if (!active) return;
        if (error) return setStatus(`Cloud se load nahi hua: ${error.message}`);
        setAllLogs(old=>{ const next={...old}; data.forEach(r=>{ if(!next[r.log_date]?.dirty) next[r.log_date]={...emptyLog(r.log_date),...r.data}; }); return next; });
      });
    return ()=>{active=false;};
  },[loadedKey,key,tick]);

  useEffect(()=>{
    if (!session || loadedKey!==key) return;
    const dirty=Object.entries(allLogs).filter(([,l])=>l.dirty);
    if (!dirty.length) return;
    const timer=setTimeout(async()=>{
      setStatus('Saving…');
      const {error} = await supabase.from('daily_logs').upsert(dirty.map(([d,{dirty:_,...data}])=>({user_id:key,log_date:d,data,updated_at:new Date().toISOString()})),{onConflict:'user_id,log_date'});
      if (error) return setStatus('Device pe saved, cloud sync pending');
      setAllLogs(old=>{ const next={...old}; dirty.forEach(([d,l])=>{ if(old[d]===l) next[d]={...l,dirty:false}; }); return next; });
      setStatus('');
    },800);
    return ()=>clearTimeout(timer);
  },[allLogs,loadedKey,key,tick]);

  function updateLog(patch) {
    setAllLogs(old=>({...old,[selectedDate]:{...(old[selectedDate]||emptyLog(selectedDate)),...patch,dirty:true}}));
  }
  async function authenticate(e) {
    e.preventDefault(); setAuthMessage('');
    if (!supabase) return;
    const result = authMode==='signup' ? await supabase.auth.signUp({email,password}) : await supabase.auth.signInWithPassword({email,password});
    if (result.error) setAuthMessage(result.error.message);
    else if (authMode==='signup' && !result.data.session) setAuthMessage('Account created. Check your email to confirm, then sign in.');
  }
  async function logout() { await supabase?.auth.signOut(); }
  function changeDate(delta) { const next=dateAdd(selectedDate,delta); if(next>=START&&next<=END)setSelectedDate(next); }
  function toggleMeal(id) { updateLog({meals:{...log.meals,[id]:!log.meals?.[id]}}); }
  function toggleExercise(i) { updateLog({exercises:{...log.exercises,[String(i)]:!log.exercises?.[String(i)]}}); }
  function addWater(amount) { updateLog({water:Math.max(0,Math.min(6000,(Number(log.water)||0)+amount))}); }
  const completedDays = dates.filter(d=>{const l=allLogs[d]; return l && ((Object.values(l.meals||{}).filter(Boolean).length>=4) || (Number(l.water)>=2000 && Number(l.sleep)>=7));}).length;
  const avgWeight = dates.map(d=>Number(allLogs[d]?.weight)).filter(n=>n>0);
  const latestWeight = log.weight || dates.filter(d=>d<=selectedDate&&allLogs[d]?.weight).map(d=>allLogs[d].weight).at(-1) || 56;
  const pending = Object.values(allLogs).some(l=>l.dirty);
  const syncText = !session ? 'Saved on this device' : status || (pending ? 'Saving…' : 'Synced');

  if (supabase && !session) return <div className="auth-shell"><div className="auth-card"><div className="brand-mark"><Activity size={22}/></div><p className="eyebrow">YOUR PERSONAL FITNESS JOURNAL</p><h1>Transform <span>82.</span></h1><p className="muted">Sign in to keep your workouts, meals, sleep and progress synced across devices.</p><form onSubmit={authenticate} className="auth-form"><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength="6" placeholder="At least 6 characters"/></label><button className="primary-btn" type="submit">{authMode==='login'?'Sign in':'Create account'}</button></form>{authMessage&&<p className="form-message">{authMessage}</p>}<button className="text-btn" onClick={()=>setAuthMode(authMode==='login'?'signup':'login')}>{authMode==='login'?"New here? Create an account":"Already registered? Sign in"}</button><p className="tiny muted">Your records are private to your account.</p></div></div>;

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu?'open':''}`}><div className="side-brand"><div className="brand-mark"><Activity size={20}/></div><div><strong>TRANSFORM <span>82</span></strong><small>FITNESS JOURNAL</small></div><button className="close-menu" onClick={()=>setMobileMenu(false)}><X/></button></div><div className="side-label">WORKSPACE</div><nav>{[['today',Activity,'Today'],['progress',TrendingUp,'Progress'],['calendar',CalendarDays,'82-day calendar']].map(([id,Icon,label])=><button key={id} className={`nav-item ${tab===id?'active':''}`} onClick={()=>{setTab(id);setMobileMenu(false)}}><Icon size={18}/>{label}</button>)}</nav><div className="sidebar-bottom"><div className="sync-pill"><Cloud size={15}/><span>{session?'Cloud account':'Cloud off'}</span><i/></div><div className="user-row"><div className="avatar">{session?.user.email?.[0]?.toUpperCase()||'M'}</div><div className="user-email">{session?.user.email||'Local mode'}</div>{session&&<button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={16}/></button>}</div></div></aside>
    {mobileMenu&&<div className="scrim" onClick={()=>setMobileMenu(false)}/>}
    <main className="main-content"><header className="topbar"><button className="menu-btn" onClick={()=>setMobileMenu(true)}><Menu/></button><div><p className="eyebrow">DECEMBER 15, 2026 — MARCH 7, 2027</p><h2>{tab==='today'?'Daily dashboard':tab==='progress'?'Your progress':'Challenge calendar'}</h2></div><div className="top-actions"><span className="live-sync" role="status">{session?<Cloud size={15}/>:<CloudOff size={15}/>} {syncText}</span></div></header>
    <div className="date-strip"><button className="date-arrow" onClick={()=>changeDate(-1)} disabled={selectedDate===START}><ChevronLeft/></button><div className="date-current"><strong>{fmt(selectedDate)}</strong><span>DAY {dayNumber} OF {dates.length}</span></div><button className="date-arrow" onClick={()=>changeDate(1)} disabled={selectedDate===END}><ChevronRight/></button><input aria-label="Choose date" type="date" min={START} max={END} value={selectedDate} onChange={e=>e.target.value&&setSelectedDate(e.target.value)}/></div>
    {tab==='today'&&<>
      <section className="hero-grid"><div className="hero-card"><div className="hero-top"><span className="eyebrow">CURRENT CHECK-IN</span></div><div className="weight-line"><div><span className="muted small">{log.weight?'Weight on this day':'Last known weight'}</span><div className="big-number">{latestWeight}<small> kg</small></div></div><div className="goal-chip"><Weight size={16}/><span>Goal checkpoint<br/><b>60–61 kg</b></span></div></div><div className="progress-track"><div style={{width:`${Math.min(100,Math.max(0,((Number(latestWeight)-56)/5)*100))}%`}}/></div><div className="hero-foot"><span>Starting: 56 kg</span><span>Milestone: 61 kg</span></div></div><div className="stat-card"><div className="stat-icon orange"><Flame/></div><span className="muted small">Calorie target</span><strong>2,550 <small>kcal</small></strong><span className="stat-note">Daily starting target</span></div><div className="stat-card"><div className="stat-icon green"><Apple/></div><span className="muted small">Protein target</span><strong>110 <small>g</small></strong><span className="stat-note">Build and recover</span></div></section>
      <section className="metric-grid"><Metric icon={Dumbbell} label="Workout" value={`${exerciseDone}/${workout.exercises.length||'—'}`} note={isRest?'Recovery day':`${Math.round(exerciseDone/Math.max(1,workout.exercises.length)*100)}% completed`} color="purple"/><Metric icon={Utensils} label="Meals" value={`${mealDone}/5`} note="Meals checked off" color="orange"/><Metric icon={Droplets} label="Water" value={`${(Number(log.water)||0)/1000} L`} note={`Goal ${WATER_GOAL/1000} L`} color="blue"/><Metric icon={Moon} label="Sleep" value={`${log.sleep||'—'} h`} note="Target 7.5–9 hours" color="indigo"/></section>
      <div className="content-grid"><section className="panel workout-panel"><PanelTitle icon={Dumbbell} title="Today's workout" subtitle={workout.subtitle}/><select className="session-pick" aria-label="Choose workout" value={log.session||''} onChange={e=>updateLog({session:e.target.value,exercises:{}})}><option value="">Plan ke hisaab se</option>{Object.keys(sessions).map(k=><option key={k}>{k}</option>)}</select>{isRest?<div className="rest-card"><Moon size={26}/><strong>Recovery day</strong><p>Take a rest, walk if you like, and get ready for the next session.</p></div>:<div className="check-list">{workout.exercises.map(([name,sets],i)=><label className={`check-row ${log.exercises?.[String(i)]?'checked':''}`} key={`${name}-${i}`}><input type="checkbox" checked={!!log.exercises?.[String(i)]} onChange={()=>toggleExercise(i)}/><span className="fake-check"><Check size={14}/></span><span className="check-name">{name}</span><span className="sets">{sets}</span></label>)}</div>}<div className="panel-tip">Start with 5–10 min warm-up. Keep 1–3 reps in reserve and prioritise good form.</div></section>
      <section className="panel meals-panel"><PanelTitle icon={Utensils} title="Meals & nutrition" subtitle="Tick each meal when completed"/><div className="meal-list">{mealPlan.map(m=><label className={`meal-row ${log.meals?.[m.id]?'checked':''}`} key={m.id}><input type="checkbox" checked={!!log.meals?.[m.id]} onChange={()=>toggleMeal(m.id)}/><span className="fake-check"><Check size={14}/></span><div className="meal-copy"><div className="meal-heading"><strong>{m.name}</strong><time>{m.time}</time></div><p>{m.items.join(' · ')}</p></div></label>)}</div><div className="meal-foot"><span>{mealDone} of 5 meals completed</span><b>{Math.round(mealDone/5*100)}%</b></div><div className="mini-track"><div style={{width:`${mealDone/5*100}%`}}/></div></section></div>
      <div className="bottom-grid"><section className="panel water-panel"><PanelTitle icon={Droplets} title="Water tracker" subtitle="Tap to add or remove 250 ml"/><div className="water-main"><strong>{(Number(log.water)||0).toLocaleString()}<small> ml</small></strong><span>of 3,000 ml</span></div><div className="water-track"><div style={{width:`${Math.min(100,(Number(log.water)||0)/3000*100)}%`}}/></div><div className="water-actions"><button onClick={()=>addWater(-250)} disabled={!log.water}><Minus size={16}/></button><button onClick={()=>addWater(250)}><Plus size={16}/> 250 ml</button><button onClick={()=>addWater(500)}><Plus size={16}/> 500 ml</button></div></section><section className="panel sleep-panel"><PanelTitle icon={Moon} title="Sleep log" subtitle="Record last night's sleep"/><div className="sleep-input"><input type="number" min="0" max="24" step="0.5" value={log.sleep} onChange={e=>updateLog({sleep:e.target.value})} placeholder="8.0"/><span>hours</span></div><div className="sleep-presets">{[6,7,7.5,8,8.5,9].map(n=><button key={n} className={Number(log.sleep)===n?'selected':''} onClick={()=>updateLog({sleep:String(n)})}>{n}h</button>)}</div></section><section className="panel checkin-panel"><PanelTitle icon={Weight} title="Body check-in" subtitle="Track your morning weight"/><label className="field-label">Weight (kg)<input type="number" min="30" max="200" step="0.1" value={log.weight} onChange={e=>updateLog({weight:e.target.value})} placeholder="56.0"/></label><label className="field-label">Calories eaten<input type="number" min="0" value={log.calories} onChange={e=>updateLog({calories:e.target.value})} placeholder="2550"/></label><label className="field-label">Protein (g)<input type="number" min="0" value={log.protein} onChange={e=>updateLog({protein:e.target.value})} placeholder="110"/></label></section></div>
      <section className="panel notes-panel"><PanelTitle icon={Activity} title="Daily notes" subtitle="Energy, strength, appetite or anything worth remembering"/><textarea value={log.notes} onChange={e=>updateLog({notes:e.target.value})} placeholder="How did today's workout and meals go?" rows="3"/></section>
    </>}
    {tab==='progress'&&<ProgressView logs={allLogs} dates={dates} completedDays={completedDays} avgWeight={avgWeight} />}
    {tab==='calendar'&&<section className="panel calendar-panel"><PanelTitle icon={CalendarDays} title="82-day challenge calendar" subtitle="Choose any day to view or update its log"/><div className="calendar-grid">{dates.map((d,i)=>{const l=allLogs[d];const done=l&&((Object.values(l.meals||{}).filter(Boolean).length>=4)||(Number(l.water)>=2000&&Number(l.sleep)>=7));return <button key={d} className={`calendar-day ${d===selectedDate?'selected':''} ${done?'done':''}`} onClick={()=>{setSelectedDate(d);setTab('today')}}><small>{new Date(`${d}T12:00:00`).toLocaleDateString('en-IN',{month:'short'})}</small><strong>{new Date(`${d}T12:00:00`).getDate()}</strong><i/></button>})}</div><div className="calendar-legend"><span><i className="legend-dot done-dot"/> Good day logged</span><span><i className="legend-dot"/> No completion mark yet</span></div></section>}
    <footer className="footer"><span>TRANSFORM 82 · BUILD CONSISTENCY, NOT PERFECTION</span><span>{syncText}</span></footer>
    </main>
  </div>;
}

function Metric({icon:Icon,label,value,note,color}) { return <div className="metric-card"><div className={`metric-icon ${color}`}><Icon size={18}/></div><div><span className="muted small">{label}</span><strong>{value}</strong><small>{note}</small></div></div>; }
function PanelTitle({icon:Icon,title,subtitle}) { return <div className="panel-title"><div className="panel-title-icon"><Icon size={18}/></div><div><h3>{title}</h3><p>{subtitle}</p></div></div>; }
function ProgressView({logs,dates,completedDays,avgWeight}) {
  const entries=dates.filter(d=>logs[d]?.weight).map(d=>({date:d,weight:Number(logs[d].weight)}));
  const first=entries[0]?.weight||56; const last=entries.at(-1)?.weight||56;
  return <div className="progress-view"><section className="metric-grid"><Metric icon={CalendarDays} label="Logged days" value={Object.keys(logs).length} note="Days with saved data" color="purple"/><Metric icon={Check} label="Good days" value={completedDays} note="Meals / water / sleep" color="green"/><Metric icon={TrendingUp} label="Weight change" value={`${last>=first?'+':''}${(last-first).toFixed(1)} kg`} note="First to latest entry" color="orange"/><Metric icon={Weight} label="Latest weight" value={`${last.toFixed(1)} kg`} note="Most recent check-in" color="blue"/></section><section className="panel"><PanelTitle icon={TrendingUp} title="Weight history" subtitle="Your saved morning weigh-ins"/>{entries.length>1&&<Chart entries={entries}/>}{entries.length?<div className="weight-history">{entries.map(e=><div className="weight-entry" key={e.date}><span>{fmt(e.date)}</span><strong>{e.weight.toFixed(1)} kg</strong><div className="weight-bar"><i style={{width:`${Math.max(5,Math.min(100,(e.weight-50)/15*100))}%`}}/></div></div>)}</div>:<div className="empty-state"><BarChart3 size={30}/><strong>No weight entries yet</strong><p>Log your morning weight on the daily dashboard to see your progress here.</p></div>}</section><section className="panel"><PanelTitle icon={Activity} title="Consistency" subtitle="A day counts when you complete 4+ meals, or log 2 L water and 7+ hours sleep"/><div className="consistency-number">{completedDays}<small> good days logged</small></div><div className="mini-track"><div style={{width:`${completedDays/83*100}%`}}/></div></section></div>;
}
function Chart({entries}) {
  const w=entries.map(e=>e.weight), min=Math.min(...w)-.5, max=Math.max(...w)+.5;
  const pts=entries.map(e=>`${10+daysBetween(START,e.date)/daysBetween(START,END)*580},${150-(e.weight-min)/(max-min)*140}`).join(' ');
  return <svg viewBox="0 0 600 160" className="chart" role="img" aria-label="Weight trend"><polyline points={pts} fill="none" stroke="#9be2a9" strokeWidth="3" strokeLinejoin="round"/></svg>;
}
function read(k) { try { return JSON.parse(localStorage.getItem(`t82:${k}`)) || {}; } catch { return {}; } }
function write(k,v) { try { localStorage.setItem(`t82:${k}`,JSON.stringify(v)); } catch {} }

createRoot(document.getElementById('root')).render(<App/>);
