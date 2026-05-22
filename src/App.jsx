import { useState, useEffect, useRef, useCallback } from "react";

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import { Toast } from "./components/Toast";
import { ProtectedRoute } from "./components/ProtectedRoute";

import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminDashboard } from "./pages/AdminDashboard";

function StudyQuestRouter() {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return <div className="ctr" style={{ minHeight: "100vh", background: "var(--bg)" }}><Loading msg="Loading StudyQuest..."/></div>;
  }

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/" replace /> : <SignupPage />} />
      <Route path="/admin-login" element={isAdmin ? <Navigate to="/admin" replace /> : <AdminLoginPage />} />

      {/* MAIN APP */}
      <Route path="/" element={<ProtectedRoute><StudyQuestApp /></ProtectedRoute>} />

      {/* ADMIN */}
      <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function AppRoot() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <Toast />
          <StudyQuestRouter />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Space+Mono:wght@400;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#07080f;--surf:#0c0e1a;--card:#101322;--card2:#151829;--bdr:#1a1d35;
  --c:#00e0c0;--g:#f5c842;--p:#a855f7;--r:#ff4f6b;--gr:#22d3a0;--b:#3b82f6;--o:#f97316;
  --tx:#dde2f5;--dm:#50597a;
  --fd:'Orbitron',sans-serif;--fm:'Space Mono',monospace;--fb:'Lora',serif;
}
html,body{height:100%;background:var(--bg);color:var(--tx);font-family:var(--fb);}
.app{display:flex;height:100vh;overflow:hidden;}
.sb{width:66px;background:var(--surf);border-right:1px solid var(--bdr);display:flex;flex-direction:column;align-items:center;padding:12px 0;gap:5px;flex-shrink:0;}
.sb-logo{font-size:22px;margin-bottom:8px;filter:drop-shadow(0 0 8px var(--c));}
.nb{width:44px;height:44px;border-radius:10px;border:none;background:transparent;cursor:pointer;font-size:18px;color:var(--dm);transition:all .2s;display:flex;align-items:center;justify-content:center;position:relative;}
.nb:hover{background:var(--card);color:var(--tx);}
.nb.act{background:var(--card2);color:var(--c);}
.nb.act::after{content:'';position:absolute;right:-1px;top:50%;transform:translateY(-50%);width:3px;height:20px;background:var(--c);border-radius:2px 0 0 2px;}
.sb-lv{margin-top:auto;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--c),var(--b));display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-weight:700;font-size:12px;color:#000;}
.main{flex:1;overflow-y:auto;padding:20px 24px;}
.main::-webkit-scrollbar{width:4px;}
.main::-webkit-scrollbar-thumb{background:var(--bdr);border-radius:2px;}
::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-thumb{background:var(--bdr);border-radius:2px;}
.page{animation:fadeUp .3s ease;}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
.pt{font-family:var(--fd);font-size:19px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:20px;}
.card{background:var(--card);border:1px solid var(--bdr);border-radius:14px;padding:18px;}
.card-s{background:var(--card);border:1px solid var(--bdr);border-radius:11px;padding:13px;}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:13px;}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;}
.btn{padding:10px 18px;border:none;border-radius:10px;cursor:pointer;font-family:var(--fd);font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;transition:all .2s;display:inline-flex;align-items:center;gap:7px;}
.btn:disabled{opacity:.4;cursor:not-allowed;}
.bc{background:linear-gradient(135deg,#00c4ae,#0070f0);color:#fff;box-shadow:0 3px 12px rgba(0,196,174,.2);}
.bc:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 5px 16px rgba(0,196,174,.3);}
.bg2{background:linear-gradient(135deg,#f5c842,#e08000);color:#1a1000;box-shadow:0 3px 12px rgba(240,180,0,.2);}
.bg2:hover:not(:disabled){transform:translateY(-2px);}
.br2{background:linear-gradient(135deg,#ff4f6b,#c0152d);color:#fff;}
.br2:hover:not(:disabled){transform:translateY(-2px);}
.bp2{background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;}
.bp2:hover:not(:disabled){transform:translateY(-2px);}
.bgh{background:var(--card2);color:var(--tx);border:1px solid var(--bdr);}
.bgh:hover:not(:disabled){border-color:var(--c);color:var(--c);}
.bor{background:linear-gradient(135deg,#f97316,#dc5b0a);color:#fff;}
.xpbar{height:8px;background:var(--surf);border-radius:4px;overflow:hidden;}
.xpfill{height:100%;background:linear-gradient(90deg,var(--c),var(--b));border-radius:4px;transition:width .8s ease;box-shadow:0 0 6px rgba(0,224,192,.35);}
.badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:20px;font-size:10px;font-family:var(--fm);font-weight:700;}
.bdgc{background:rgba(0,224,192,.1);color:var(--c);border:1px solid rgba(0,224,192,.22);}
.bdgg{background:rgba(245,200,66,.1);color:var(--g);border:1px solid rgba(245,200,66,.22);}
.bdgp{background:rgba(168,85,247,.1);color:var(--p);border:1px solid rgba(168,85,247,.22);}
.bdgr{background:rgba(255,79,107,.1);color:var(--r);border:1px solid rgba(255,79,107,.22);}
.bdggr{background:rgba(34,211,160,.1);color:var(--gr);border:1px solid rgba(34,211,160,.22);}
input,textarea,select{background:var(--surf);border:1px solid var(--bdr);border-radius:10px;color:var(--tx);padding:10px 13px;font-family:var(--fb);font-size:14px;width:100%;outline:none;transition:border-color .2s;}
input:focus,textarea:focus{border-color:var(--c);box-shadow:0 0 0 3px rgba(0,224,192,.07);}
select{cursor:pointer;}
.opt{width:100%;padding:12px 15px;background:var(--surf);border:1px solid var(--bdr);border-radius:10px;color:var(--tx);text-align:left;cursor:pointer;font-family:var(--fb);font-size:14px;transition:all .2s;display:flex;align-items:flex-start;gap:10px;}
.opt:hover:not(:disabled){border-color:var(--c);background:rgba(0,224,192,.04);}
.opt.ok{border-color:var(--gr);background:rgba(34,211,160,.07);color:var(--gr);}
.opt.ng{border-color:var(--r);background:rgba(255,79,107,.07);color:var(--r);}
.opt:disabled{cursor:default;}
.tag-e{background:rgba(34,211,160,.16);color:var(--gr);border-radius:4px;padding:2px 7px;font-size:10px;font-family:var(--fm);text-transform:uppercase;}
.tag-m{background:rgba(245,200,66,.16);color:var(--g);border-radius:4px;padding:2px 7px;font-size:10px;font-family:var(--fm);text-transform:uppercase;}
.tag-h{background:rgba(255,79,107,.16);color:var(--r);border-radius:4px;padding:2px 7px;font-size:10px;font-family:var(--fm);text-transform:uppercase;}
.boss-hp{height:20px;border-radius:10px;background:var(--surf);overflow:hidden;border:1px solid var(--bdr);}
.boss-hpf{height:100%;background:linear-gradient(90deg,#ff4f6b,#ff0044);border-radius:10px;transition:width .5s ease;box-shadow:0 0 10px rgba(255,79,107,.45);}
.ach-card{padding:15px 11px;border-radius:13px;border:1px solid var(--bdr);background:var(--card);text-align:center;transition:all .3s;cursor:pointer;}
.ach-card:hover{transform:translateY(-3px);}
.ach-card.un{border-color:rgba(245,200,66,.35);box-shadow:0 0 14px rgba(245,200,66,.07);}
.ach-card.lk{opacity:.35;filter:grayscale(1);}
.hmc{width:12px;height:12px;border-radius:2px;cursor:pointer;transition:transform .15s;}
.hmc:hover{transform:scale(1.5);}
.lb-row{display:flex;align-items:center;gap:13px;padding:11px 15px;border-radius:12px;border:1px solid var(--bdr);background:var(--card);margin-bottom:7px;}
.lb-row.me{border-color:rgba(0,224,192,.35);background:rgba(0,224,192,.04);}
.pomo-ring{transform:rotate(-90deg);transform-origin:50% 50%;}
.pomo-track{fill:none;stroke:var(--bdr);stroke-width:12;}
.pomo-prog{fill:none;stroke-linecap:round;stroke-width:12;transition:stroke-dashoffset 1s linear;}
.sl{font-family:var(--fm);font-size:10px;color:var(--dm);text-transform:uppercase;letter-spacing:2px;margin-bottom:9px;}
.div{height:1px;background:var(--bdr);margin:16px 0;}
.toast{position:fixed;top:16px;right:16px;background:var(--card2);border:1px solid var(--c);border-radius:12px;padding:12px 18px;z-index:9999;font-family:var(--fm);font-size:13px;display:flex;align-items:center;gap:8px;box-shadow:0 0 18px rgba(0,224,192,.18);animation:fadeUp .3s ease;}
.spin-seg{transition:transform .2s;}
.sk-node{cursor:pointer;transition:opacity .2s;}
.sk-node:hover{opacity:.8;}
@keyframes pulse2{0%,100%{opacity:1;}50%{opacity:.55;}}
.pulse{animation:pulse2 2s infinite;}
@keyframes blink{0%,100%{color:var(--r);}50%{color:var(--tx);}}
.blink{animation:blink 1s infinite;}
.rowf{display:flex;align-items:center;}
.colc{display:flex;flex-direction:column;}
.bw{justify-content:space-between;}
.ctr{justify-content:center;align-items:center;}
.g8{gap:8px;}.g12{gap:12px;}.g16{gap:16px;}
.w100{width:100%;}
.mb8{margin-bottom:8px;}.mb12{margin-bottom:12px;}.mb16{margin-bottom:16px;}.mb20{margin-bottom:20px;}
.mt8{margin-top:8px;}.mt12{margin-top:12px;}.mt16{margin-top:16px;}
.tac{text-align:center;}.tar{text-align:right;}
.fd{font-family:var(--fd);}.fm{font-family:var(--fm);}.fb{font-family:var(--fb);}
.fw7{font-weight:700;}.fw6{font-weight:600;}
.cc{color:var(--c);}.cg{color:var(--g);}.cp{color:var(--p);}.cr{color:var(--r);}.cgr{color:var(--gr);}.cdm{color:var(--dm);}
.rel{position:relative;}.abs{position:absolute;}
.ovh{overflow:hidden;}
.fs10{font-size:10px;}.fs11{font-size:11px;}.fs12{font-size:12px;}.fs13{font-size:13px;}.fs14{font-size:14px;}
.fs16{font-size:16px;}.fs18{font-size:18px;}.fs20{font-size:20px;}.fs24{font-size:24px;}.fs28{font-size:28px;}.fs32{font-size:32px;}.fs40{font-size:40px;}.fs48{font-size:48px;}
.statbar{height:2px;position:absolute;top:0;left:0;right:0;border-radius:14px 14px 0 0;}
@media(max-width:600px){.g3{grid-template-columns:1fr 1fr;}.g4{grid-template-columns:repeat(3,1fr);}}
`;

const ACHIEVEMENTS_DATA = [
  {id:1,icon:"🔥",name:"On Fire",desc:"7-day streak",unlocked:true,xp:100},
  {id:2,icon:"⚡",name:"Speed Demon",desc:"Test under 3 min",unlocked:true,xp:150},
  {id:3,icon:"💎",name:"Perfectionist",desc:"100% on any test",unlocked:false,xp:200},
  {id:4,icon:"🌙",name:"Night Owl",desc:"???",unlocked:false,xp:75,hidden:true},
  {id:5,icon:"🏆",name:"Champion",desc:"Win 5 boss battles",unlocked:false,xp:300},
  {id:6,icon:"📚",name:"Bibliophile",desc:"Upload 10 docs",unlocked:false,xp:150},
  {id:7,icon:"🎯",name:"Sharp Shooter",desc:"90%+ accuracy 3×",unlocked:true,xp:175},
  {id:8,icon:"⚗️",name:"Mad Scientist",desc:"???",unlocked:false,xp:125,hidden:true},
  {id:9,icon:"🌟",name:"Star Student",desc:"Complete 30 missions",unlocked:false,xp:500},
  {id:10,icon:"🤝",name:"Team Player",desc:"Study with a buddy",unlocked:false,xp:100},
  {id:11,icon:"🧠",name:"Big Brain",desc:"Finish skill branch",unlocked:true,xp:250},
  {id:12,icon:"✨",name:"Mystery",desc:"???",unlocked:false,hidden:true,xp:999},
];

const SKILL_NODES = [
  {id:1,name:"Foundations",x:350,y:60,lvl:1,done:true,ch:[2,3]},
  {id:2,name:"Core Concepts",x:190,y:160,lvl:2,done:true,ch:[4,5]},
  {id:3,name:"Applied Theory",x:510,y:160,lvl:2,done:true,ch:[5,6]},
  {id:4,name:"Problem Solving",x:100,y:270,lvl:3,done:true,ch:[7]},
  {id:5,name:"Critical Analysis",x:350,y:270,lvl:3,done:false,ch:[7,8]},
  {id:6,name:"Case Studies",x:600,y:270,lvl:3,done:false,ch:[8]},
  {id:7,name:"Advanced Topics",x:210,y:385,lvl:4,done:false,ch:[9]},
  {id:8,name:"Research Methods",x:490,y:385,lvl:4,done:false,ch:[9]},
  {id:9,name:"Mastery",x:350,y:490,lvl:5,done:false,ch:[]},
];

const LEADERBOARD_DATA = [
  {rank:1,name:"KiraStorm",lvl:12,xp:8450,streak:34,av:"⚡"},
  {rank:2,name:"NeoScholar",lvl:11,xp:7920,streak:21,av:"🔮"},
  {rank:3,name:"ByteWizard",lvl:11,xp:7650,streak:18,av:"🐉"},
  {rank:4,name:"You",lvl:5,xp:1240,streak:7,av:"🎯",me:true},
  {rank:5,name:"StudyBot9",lvl:5,xp:1180,streak:5,av:"🤖"},
  {rank:6,name:"AcademiaX",lvl:4,xp:980,streak:3,av:"📖"},
  {rank:7,name:"QuizKing",lvl:4,xp:850,streak:9,av:"👑"},
];

const DAILY_MISSIONS_DATA = [
  {id:1,task:"Complete 1 AI mock test",xp:50,done:true,icon:"🧠"},
  {id:2,task:"Answer 10 questions correctly",xp:30,done:true,icon:"✅"},
  {id:3,task:"Focus Mode for 25 minutes",xp:40,done:false,icon:"⏱️"},
  {id:4,task:"Write in your study journal",xp:20,done:false,icon:"📖"},
];

const WEEKLY_QUESTS_DATA = [
  {id:1,task:"Complete 3 skill tree topics",xp:200,done:false,prog:1,total:3,icon:"🌳"},
  {id:2,task:"Win 1 boss battle",xp:300,done:false,prog:0,total:1,icon:"👹"},
  {id:3,task:"Maintain a 7-day streak",xp:500,done:false,prog:7,total:7,icon:"🔥"},
  {id:4,task:"Upload 2 study materials",xp:150,done:false,prog:0,total:2,icon:"📄"},
];

const SPIN_CHALLENGES = [
  {task:"Solve 5 hard questions",xp:100,color:"#ff4f6b"},
  {task:"Speed run 10 Qs in 5 min",xp:150,color:"#f5c842"},
  {task:"Upload notes & take test",xp:200,color:"#a855f7"},
  {task:"Boss Battle challenge",xp:300,color:"#00e0c0"},
  {task:"Revise your weakest topic",xp:75,color:"#3b82f6"},
  {task:"2 Pomodoro sessions",xp:80,color:"#22d3a0"},
  {task:"Teach-back a concept",xp:120,color:"#f97316"},
  {task:"Complete daily missions",xp:90,color:"#ec4899"},
];

const STUDY_BUDDIES = [
  {name:"AlphaLearn",goals:["Math","Physics"],streak:12,lvl:7,av:"🚀"},
  {name:"CodeSage",goals:["CS","Algorithms"],streak:5,lvl:4,av:"💻"},
  {name:"MindForge",goals:["History","Writing"],streak:20,lvl:9,av:"⚔️"},
];

function generateHeatmap() {
  const cells = [];
  const now = new Date();
  for (let i = 181; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const v = Math.random();
    cells.push({date:d.toLocaleDateString(),level:v < 0.35 ? 0 : v < 0.55 ? 1 : v < 0.75 ? 2 : v < 0.9 ? 3 : 4});
  }
  return cells;
}
const HEATMAP_DATA = generateHeatmap();

function heatColor(l) {
  return ["#1a1d35","rgba(0,224,192,.2)","rgba(0,224,192,.45)","rgba(0,224,192,.72)","var(--c)"][l];
}

function normalizeQuestions(rawQuestions) {
  if (!Array.isArray(rawQuestions)) return [];

  return rawQuestions
    .map((question, index) => {
      const text = question?.q || question?.question || question?.text || "";
      const options = Array.isArray(question?.options) ? question.options.slice(0, 4) : [];
      const answer = Number.isInteger(question?.answer)
        ? question.answer
        : options.findIndex((option) => option === question?.answer || option === question?.correctAnswer);

      if (!text.trim() || options.length !== 4 || answer < 0 || answer > 3) return null;

      return {
        id: question?.id || `q-${Date.now()}-${index}`,
        q: text,
        options,
        answer,
        explanation: question?.explanation || "Review the correct answer and try a similar question next.",
        difficulty: question?.difficulty || "medium",
      };
    })
    .filter(Boolean);
}

function saveQuizSummary({ topic, source, questions, userEmail }) {
  const stored = JSON.parse(localStorage.getItem("studyquestQuizzes") || "[]");
  const summary = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    topic,
    source,
    count: questions.length,
    userEmail,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem("studyquestQuizzes", JSON.stringify([summary, ...stored].slice(0, 100)));
}

async function generateQuestions(topic, numQuestions = 5, difficulty = "mixed") {
  const res = await fetch("http://localhost:5000/api/ai/generate-from-topic", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic: `${topic} (${difficulty} difficulty)`, numQuestions }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Question generation failed");
  }

  const questions = normalizeQuestions(data.questions);
  if (questions.length === 0) {
    throw new Error("AI returned questions in an unsupported format");
  }

  return questions;
}

// ─── XP Bar Component ───
function XPBar({pct}) {
  return <div className="xpbar"><div className="xpfill" style={{width:`${Math.min(100,pct)}%`}}></div></div>;
}

// ─── Toast ───


// ─── Loading Dots ───
function Loading({msg="Generating..."}) {
  return (
    <div className="tac" style={{padding:"32px 0"}}>
      <div className="fs24 pulse mb12">⚡</div>
      <div className="fm fs13 cdm">{msg}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// DASHBOARD PAGE
// ═══════════════════════════════════════════════════════
function DashboardPage({user,setPage}) {
  const xpInLevel = user.xp % 400;
  const pct = Math.round(xpInLevel / 400 * 100);
  const doneCount = DAILY_MISSIONS_DATA.filter(m=>m.done).length;

  return (
    <div className="page">
      <div className="rowf bw mb20">
        <div>
          <div className="pt" style={{marginBottom:2}}>⚡ STUDYQUEST</div>
          <div className="fm fs11 cdm">Welcome back, Scholar!</div>
        </div>
        <div className="rowf g8">
          <span className="badge bdgr">🔥 {user.streak} Days</span>
          <span className="badge bdgg">🛡️ {user.shields} Shields</span>
          <span className="badge bdgp">🪙 {user.coins}</span>
        </div>
      </div>

      {/* Hero Card */}
      <div className="card mb16 rel ovh" style={{background:"linear-gradient(135deg,#0d1025,#0a0e28)",border:"1px solid rgba(0,224,192,.18)"}}>
        <div className="abs" style={{inset:0,background:"radial-gradient(circle at 85% 50%,rgba(0,224,192,.06),transparent 60%)",pointerEvents:"none"}}/>
        <div className="rowf g16">
          <div style={{width:60,height:60,borderRadius:14,background:"linear-gradient(135deg,#0a1535,#1a2060)",border:"2px solid rgba(0,224,192,.35)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>🎯</div>
          <div style={{flex:1}}>
            <div className="rowf g8 mb8">
              <span className="fd fw7 fs16">Scholar</span>
              <span className="badge bdgg">LV {user.level}</span>
              <span className="badge bdgc">{user.title}</span>
            </div>
            <div className="rowf bw mb4">
              <span className="fm fs10 cdm">XP PROGRESS</span>
              <span className="fm fs10 cc">{xpInLevel} / 400</span>
            </div>
            <XPBar pct={pct}/>
            <div className="fm fs10 cdm mt8">Next level: <span className="cg">{400-xpInLevel} XP</span></div>
          </div>
          <div className="colc" style={{flexShrink:0,textAlign:"right"}}>
            <div className="fd fw7 fs28 cg">{user.xp.toLocaleString()}</div>
            <div className="fm fs10 cdm">TOTAL XP</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="g4 mb16">
        {[
          {lbl:"Streak",val:user.streak,suf:"d",icon:"🔥",grad:"var(--r)"},
          {lbl:"Topics",val:12,suf:"",icon:"📚",grad:"var(--c)"},
          {lbl:"Accuracy",val:"87",suf:"%",icon:"🎯",grad:"var(--gr)"},
          {lbl:"Rank",val:"#4",suf:"",icon:"🏆",grad:"var(--g)"},
        ].map(s=>(
          <div key={s.lbl} className="card rel ovh">
            <div className="statbar" style={{background:`linear-gradient(90deg,${s.grad},transparent)`}}/>
            <div className="fs18 mb4">{s.icon}</div>
            <div className="fd fw7 fs20" style={{color:s.grad}}>{s.val}<span className="fs12">{s.suf}</span></div>
            <div className="fm fs10 cdm">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Missions + Skill Preview */}
      <div className="g2 mb16">
        <div>
          <div className="sl">DAILY MISSIONS ({doneCount}/{DAILY_MISSIONS_DATA.length})</div>
          <div className="card">
            {DAILY_MISSIONS_DATA.map(m=>(
              <div key={m.id} className="rowf bw mb8" style={{paddingBottom:8,borderBottom:"1px solid var(--bdr)"}}>
                <div className="rowf g8">
                  <span>{m.icon}</span>
                  <span className="fs13" style={{textDecoration:m.done?"line-through":"none",opacity:m.done?.55:1}}>{m.task}</span>
                </div>
                <span className={`badge ${m.done?"bdggr":"bdgc"}`}>{m.done?"✓":`+${m.xp}`}</span>
              </div>
            ))}
            <button className="btn bgh w100 mt8" onClick={()=>setPage("missions")}>View All →</button>
          </div>
        </div>
        <div>
          <div className="sl">SKILL TREE</div>
          <div className="card">
            {SKILL_NODES.slice(0,5).map(n=>(
              <div key={n.id} className="rowf bw mb8" style={{paddingBottom:8,borderBottom:"1px solid var(--bdr)"}}>
                <div className="rowf g8">
                  <span>{n.done?"✅":n.lvl<=3?"🔓":"🔒"}</span>
                  <span className="fs13">{n.name}</span>
                </div>
                <span className={`badge ${n.done?"bdggr":"bdgc"}`}>Lv.{n.lvl}</span>
              </div>
            ))}
            <button className="btn bgh w100 mt8" onClick={()=>setPage("skillTree")}>View Tree →</button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="sl">QUICK ACTIONS</div>
      <div className="g3">
        {[
          {lbl:"AI Mock Test",icon:"🧠",pg:"test",cls:"bc"},
          {lbl:"Boss Battle",icon:"👹",pg:"bossBattle",cls:"br2"},
          {lbl:"Focus Mode",icon:"⏱️",pg:"focus",cls:"bg2"},
        ].map(a=>(
          <button key={a.pg} className={`btn ${a.cls} w100`} style={{justifyContent:"center",padding:"14px"}} onClick={()=>setPage(a.pg)}>
            {a.icon} {a.lbl}
          </button>
        ))}
      </div>

      {/* Burnout Detection */}
      <div className="card mt16 rowf g12" style={{border:"1px solid rgba(245,200,66,.2)",background:"rgba(245,200,66,.04)"}}>
        <span className="fs20">💡</span>
        <div>
          <div className="fd fw7 fs12 cg mb4">PERFORMANCE INSIGHT</div>
          <div className="fs13">Your accuracy dropped 8% this week. Consider reviewing <span className="cc">Critical Analysis</span> — that's where most errors occurred.</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// AI TEST PAGE
// ═══════════════════════════════════════════════════════
function AITestPage({addXP,showToast,authUser}) {
  const [mode, setMode] = useState("input"); // input | loading | quiz | result
  const [topic, setTopic] = useState("");
  const [material, setMaterial] = useState("");
  const [inputType, setInputType] = useState("topic"); // topic | upload
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [difficulty, setDifficulty] = useState("mixed");
  const [qType, setQType] = useState("mcq");
  const [error, setError] = useState("");

  const startTest = async () => {
    if (inputType==="topic" && !topic.trim()) return setError("Enter a topic!");
    if (inputType==="upload" && !material.trim()) return setError("Paste your study material!");
    setError(""); setMode("loading");
    try {
      const src = inputType==="topic" ? topic : `Based on this material:\n${material.slice(0,1500)}\n\nGenerate questions`;
      const topicStr = inputType==="topic" ? topic : "the provided study material";
      const qs = await generateQuestions(topicStr + (inputType==="upload"?". "+src:""), 5, difficulty);
      saveQuizSummary({ topic: topicStr, source: inputType, questions: qs, userEmail: authUser?.email });
      setQuestions(qs); setAnswers([]); setCurrent(0); setSelected(null); setRevealed(false);
      setMode("quiz");
    } catch {
      setMode("input"); setError("Failed to generate questions. Try again.");
    }
  };

  const selectAnswer = (i) => {
    if (revealed) return;
    const activeQuestion = questions[current];
    if (!activeQuestion) return setError("Question is not ready yet.");
    setSelected(i); setRevealed(true);
    const isCorrect = i === activeQuestion.answer;
    setAnswers(prev=>[...prev,{selected:i,correct:activeQuestion.answer,isCorrect}]);
  };

  const nextQuestion = () => {
    if (current < questions?.length-1) {
      setCurrent(c=>c+1); setSelected(null); setRevealed(false);
    } else {
      setMode("result");
    }
  };

  const score = answers.filter(a=>a.isCorrect).length;
  const accuracy = questions?.length ? Math.round(score/questions?.length*100) : 0;
  const xpEarned = score*20 + (accuracy>=90?50:accuracy>=70?25:0);

  const handleFinish = () => {
    addXP(xpEarned);
    showToast(`+${xpEarned} XP earned! ${accuracy>=90?"🎯 Amazing!":accuracy>=70?"Good work!":"Keep practicing!"}`);
    setMode("input"); setTopic(""); setMaterial(""); setQuestions([]); setAnswers([]);
  };

  const q = questions?.[current];

  if (mode==="loading") return <div className="page"><div className="pt">🧠 AI MOCK TEST</div><Loading msg="Generating your personalized test..."/></div>;

  if (mode==="result") return (
    <div className="page">
      <div className="pt">🧠 TEST RESULTS</div>
      <div className="card tac mb16" style={{background:"linear-gradient(135deg,#0d1025,#0a0e28)",border:`1px solid ${accuracy>=80?"rgba(34,211,160,.3)":"rgba(255,79,107,.2)"}`}}>
        <div className="fs48 mb8">{accuracy>=90?"🎯":accuracy>=70?"⭐":"📖"}</div>
        <div className="fd fw7 fs32 mb4" style={{color:accuracy>=80?"var(--gr)":accuracy>=60?"var(--g)":"var(--r)"}}>{accuracy}%</div>
        <div className="fm fs13 cdm mb12">{score}/{questions?.length} correct</div>
        <div className="rowf ctr g8 mb16">
          <span className="badge bdgg">+{xpEarned} XP</span>
          {accuracy===100&&<span className="badge bdgc">💎 Perfect!</span>}
          {accuracy>=90&&<span className="badge bdgr">🔥 On Fire!</span>}
        </div>
        <button className="btn bc" onClick={handleFinish}>Claim XP & Continue</button>
      </div>
      <div className="sl">QUESTION REVIEW</div>
      {questions?.map((q2,i)=>(
        <div key={i} className="card mb8" style={{border:`1px solid ${answers[i]?.isCorrect?"rgba(34,211,160,.25)":"rgba(255,79,107,.2)"}`}}>
          <div className="rowf bw mb8">
            <span className="fm fs11" style={{color:answers[i]?.isCorrect?"var(--gr)":"var(--r)"}}>{answers[i]?.isCorrect?"✓ CORRECT":"✗ WRONG"}</span>
            <span className={`tag-${q2.difficulty?.slice(0,1)==="e"?"e":q2.difficulty?.slice(0,1)==="h"?"h":"m"}`}>{q2.difficulty||"medium"}</span>
          </div>
          <div className="fs14 mb8">{q2.q}</div>
          <div className="fs12 cdm" style={{padding:"8px 12px",background:"var(--surf)",borderRadius:8,borderLeft:"2px solid var(--c)"}}>💡 {q2.explanation}</div>
        </div>
      ))}
    </div>
  );

  if (mode==="quiz" && !q) return (
    <div className="page">
      <div className="pt">AI MOCK TEST</div>
      <Loading msg="Preparing questions..." />
    </div>
  );

  if (mode==="quiz" && q) return (
    <div className="page">
      <div className="rowf bw mb16">
        <div className="pt" style={{margin:0}}>🧠 MOCK TEST</div>
        <div className="rowf g8">
          <span className="fm fs12 cdm">Q {current+1}/{questions?.length}</span>
          <span className={`tag-${q.difficulty?.slice(0,1)==="e"?"e":q.difficulty?.slice(0,1)==="h"?"h":"m"}`}>{q.difficulty||"medium"}</span>
        </div>
      </div>
      <div className="xpbar mb16" style={{height:4}}>
        <div className="xpfill" style={{width:`${(current/questions?.length)*100}%`,transition:"width .4s"}}/>
      </div>
      <div className="card mb16">
        <div className="fm fs11 cdm mb8">QUESTION {current+1}</div>
        <div style={{fontSize:15,lineHeight:1.7}}>{q.q}</div>
      </div>
      <div className="colc g8 mb16">
        {q.options.map((opt,i)=>(
          <button key={i} className={`opt${revealed?(i===q.answer?" ok":i===selected?" ng":""):" "}`}
            onClick={()=>selectAnswer(i)} disabled={revealed}>
            <span className="fm fs12" style={{color:"var(--dm)",flexShrink:0}}>{String.fromCharCode(65+i)})</span>
            <span>{opt.replace(/^[A-D]\)\s*/,"")}</span>
            {revealed && i===q.answer && <span className="fs12" style={{marginLeft:"auto"}}>✓</span>}
          </button>
        ))}
      </div>
      {revealed && (
        <div className="card mb16" style={{border:"1px solid rgba(0,224,192,.2)",background:"rgba(0,224,192,.04)"}}>
          <div className="fm fs11 cc mb4">💡 EXPLANATION</div>
          <div className="fs13" style={{lineHeight:1.6}}>{q.explanation}</div>
        </div>
      )}
      {revealed && (
        <button className="btn bc w100" onClick={nextQuestion}>
          {current<questions?.length-1?"Next Question →":"See Results →"}
        </button>
      )}
    </div>
  );

  return (
    <div className="page">
      <div className="pt">🧠 AI MOCK TEST</div>
      <div className="g2 mb16">
        {["topic","upload"].map(t=>(
          <button key={t} className={`btn ${inputType===t?"bc":"bgh"} w100`} style={{justifyContent:"center"}} onClick={()=>setInputType(t)}>
            {t==="topic"?"📝 Topic-Based":"📄 Upload Material"}
          </button>
        ))}
      </div>

      {inputType==="topic" ? (
        <div className="mb16">
          <div className="sl">TOPIC</div>
          <input placeholder="e.g. Photosynthesis, World War II, Calculus..." value={topic} onChange={e=>setTopic(e.target.value)} onKeyDown={e=>e.key==="Enter"&&startTest()}/>
        </div>
      ) : (
        <div className="mb16">
          <div className="sl">PASTE YOUR NOTES / MATERIAL</div>
          <textarea rows={6} placeholder="Paste your study notes, textbook content, or any material here..." value={material} onChange={e=>setMaterial(e.target.value)} style={{resize:"vertical"}}/>
        </div>
      )}

      <div className="g2 mb16">
        <div>
          <div className="sl">DIFFICULTY</div>
          <select value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
            <option value="mixed">Mixed</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div>
          <div className="sl">QUESTION TYPE</div>
          <select value={qType} onChange={e=>setQType(e.target.value)}>
            <option value="mcq">Multiple Choice</option>
            <option value="mixed">Mixed Format</option>
            <option value="concept">Conceptual</option>
          </select>
        </div>
      </div>

      {error && <div className="fm fs12 cr mb12">{error}</div>}

      <button className="btn bc w100" style={{justifyContent:"center",padding:14}} onClick={startTest}>
        ⚡ Generate Test
      </button>

      <div className="div"/>
      <div className="sl">ADAPTIVE SYSTEM</div>
      <div className="g3">
        {[
          {icon:"📊",lbl:"Accuracy Tracking",desc:"Questions adapt to your performance"},
          {icon:"🎯",lbl:"Smart Difficulty",desc:"Auto-adjusts based on your speed"},
          {icon:"🔄",lbl:"Revision Mode",desc:"Switches focus to weak areas"},
        ].map(f=>(
          <div key={f.lbl} className="card-s">
            <div className="fs20 mb8">{f.icon}</div>
            <div className="fd fw7 fs11 mb4">{f.lbl}</div>
            <div className="fs12 cdm">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SKILL TREE PAGE
// ═══════════════════════════════════════════════════════
function SkillTreePage({addXP,showToast}) {
  const [nodes, setNodes] = useState(SKILL_NODES);
  const [selected, setSelected] = useState(null);

  const unlock = (node) => {
    if (node.done) return;
    const prereqs = nodes.filter(n=>n.ch.includes(node.id));
    const prereqsDone = prereqs.length===0 || prereqs.some(n=>n.done);
    if (!prereqsDone) { showToast("Complete prerequisites first!","var(--r)"); return; }
    setNodes(prev=>prev.map(n=>n.id===node.id?{...n,done:true}:n));
    addXP(150);
    showToast(`🌳 Unlocked: ${node.name}! +150 XP`);
  };

  const getColor = (n) => n.done?"var(--gr)":n.lvl===1?"var(--c)":n.lvl===2?"var(--b)":n.lvl===3?"var(--p)":n.lvl===4?"var(--g)":"var(--r)";

  const edges = [];
  nodes.forEach(n=>n.ch.forEach(cid=>{
    const child = nodes.find(x=>x.id===cid);
    if (child) edges.push({x1:n.x,y1:n.y,x2:child.x,y2:child.y,done:n.done&&child.done});
  }));

  const sel = selected ? nodes.find(n=>n.id===selected) : null;

  return (
    <div className="page">
      <div className="pt">🌳 SKILL TREE</div>
      <div className="card mb16" style={{overflowX:"auto"}}>
        <svg width="700" height="560" viewBox="0 0 700 560" style={{display:"block",margin:"0 auto"}}>
          {edges.map((e,i)=>(
            <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
              stroke={e.done?"rgba(34,211,160,.4)":"rgba(26,29,53,.8)"} strokeWidth="2" strokeDasharray={e.done?"none":"6 4"}/>
          ))}
          {nodes.map(n=>{
            const col = getColor(n);
            const isSel = selected===n.id;
            return (
              <g key={n.id} className="sk-node" onClick={()=>setSelected(n.id===selected?null:n.id)}>
                <circle cx={n.x} cy={n.y} r={isSel?30:26}
                  fill={n.done?"rgba(34,211,160,.15)":"rgba(10,11,20,.8)"}
                  stroke={isSel?"var(--g)":col} strokeWidth={isSel?3:2}/>
                {n.done && <circle cx={n.x} cy={n.y} r={30} fill="none" stroke="rgba(34,211,160,.2)" strokeWidth="6"/>}
                <text x={n.x} y={n.y+5} textAnchor="middle" fill={col} fontSize="14" fontWeight="700">
                  {n.done?"✓":n.lvl}
                </text>
                <text x={n.x} y={n.y+48} textAnchor="middle" fill="rgba(221,226,245,.7)" fontSize="10" fontFamily="'Space Mono',monospace">
                  {n.name.length>12?n.name.slice(0,12)+"…":n.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {sel && (
        <div className="card mb16" style={{border:`1px solid ${sel.done?"rgba(34,211,160,.3)":"rgba(0,224,192,.2)"}`}}>
          <div className="rowf bw mb12">
            <div>
              <div className="fd fw7 fs16 mb4">{sel.name}</div>
              <div className="rowf g8">
                <span className="badge bdgc">Level {sel.lvl}</span>
                <span className={`badge ${sel.done?"bdggr":"bdgp"}`}>{sel.done?"✓ Complete":"Locked"}</span>
              </div>
            </div>
            {!sel.done && (
              <button className="btn bc" onClick={()=>unlock(sel)}>🔓 Unlock (+150 XP)</button>
            )}
          </div>
          {sel.ch.length>0 && (
            <div className="fs12 cdm">Unlocks: {sel.ch.map(id=>nodes.find(n=>n.id===id)?.name).join(", ")}</div>
          )}
        </div>
      )}

      <div className="g3">
        {[
          {icon:"✅",lbl:"Completed",val:nodes.filter(n=>n.done).length,col:"var(--gr)"},
          {icon:"🔓",lbl:"Available",val:nodes.filter(n=>!n.done&&nodes.some(p=>p.ch.includes(n.id)&&p.done)).length,col:"var(--c)"},
          {icon:"🔒",lbl:"Locked",val:nodes.filter(n=>!n.done&&!nodes.some(p=>p.ch.includes(n.id)&&p.done)&&n.id!==1).length,col:"var(--dm)"},
        ].map(s=>(
          <div key={s.lbl} className="card tac">
            <div className="fs24 mb4">{s.icon}</div>
            <div className="fd fw7 fs24 mb4" style={{color:s.col}}>{s.val}</div>
            <div className="fm fs10 cdm">{s.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// BOSS BATTLE PAGE
// ═══════════════════════════════════════════════════════
function BossBattlePage({addXP,showToast,authUser}) {
  const [state, setState] = useState("ready"); // ready | loading | battle | won | lost
  const [topic, setTopic] = useState("General Knowledge");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [bossHP, setBossHP] = useState(100);
  const [playerHP, setPlayerHP] = useState(100);
  const [timeLeft, setTimeLeft] = useState(90);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [, setWithHints] = useState(false);
  const [error, setError] = useState("");
  const timerRef = useRef(null);

  const BOSS = {name:"OMEGA MIND",emoji:"👹",hp:100};

  useEffect(()=>{
    if (state !== "battle") return undefined;
    timerRef.current = setInterval(()=>{
      setTimeLeft((time) => {
        if (time <= 1) {
          clearInterval(timerRef.current);
          setTimeout(() => setState("lost"), 0);
          return 0;
        }
        return time - 1;
      });
    },1000);
    return ()=>clearInterval(timerRef.current);
  },[state]);

  const startBattle = async () => {
    setError("");
    setState("loading");
    try {
      const qs = await generateQuestions(topic, 5, "hard");
      saveQuizSummary({ topic, source: "boss battle", questions: qs, userEmail: authUser?.email });
      setQuestions(qs); setCurrent(0); setBossHP(100); setPlayerHP(100);
      setTimeLeft(90); setSelected(null); setRevealed(false);
      setState("battle");
    } catch(e) { setState("ready"); setError(e.message || "Failed to summon boss."); showToast("Failed to summon boss!","var(--r)"); }
  };

  const attack = (i) => {
    if (revealed) return;
    const activeQuestion = questions[current];
    if (!activeQuestion) return;
    setSelected(i); setRevealed(true);
    const correct = i===activeQuestion.answer;
    if (correct) {
      const dmg = 20;
      setBossHP(h=>{
        const nextHP = Math.max(0,h-dmg);
        if (nextHP<=0) { clearInterval(timerRef.current); setTimeout(()=>setState("won"),600); }
        return nextHP;
      });
    } else {
      setPlayerHP(h=>{
        const nextHP = Math.max(0,h-25);
        if (nextHP<=0) { clearInterval(timerRef.current); setTimeout(()=>setState("lost"),600); }
        return nextHP;
      });
    }
  };

  const nextQ = () => {
    if (current<questions?.length-1) { setCurrent(c=>c+1); setSelected(null); setRevealed(false); }
    else { clearInterval(timerRef.current); if(bossHP>0) setState("lost"); else setState("won"); }
  };

  const timerColor = timeLeft>30?"var(--c)":timeLeft>15?"var(--g)":"var(--r)";
  const q = questions?.[current];
  if (state==="battle" && !q) {
  return (
    <div className="page">
      <div className="pt">🧠 AI MOCK TEST</div>
      <Loading msg="Preparing questions..." />
    </div>
  );
}

  if (state==="loading") return <div className="page"><div className="pt">👹 BOSS BATTLE</div><Loading msg="Summoning boss..."/></div>;

  if (state==="won") return (
    <div className="page tac">
      <div className="fs48 mb12" style={{animation:"bounce-sm 1s infinite"}}>🏆</div>
      <div className="fd fw7 fs24 cg mb8">VICTORY!</div>
      <div className="fs14 cdm mb16">You defeated {BOSS.name} with {timeLeft}s remaining!</div>
      <div className="rowf ctr g8 mb20">
        <span className="badge bdgg">+300 XP</span>
        <span className="badge bdgp">🥇 Boss Slayer</span>
      </div>
      <button className="btn bg2" onClick={()=>{addXP(300);showToast("👹 Boss defeated! +300 XP");setState("ready");}}>Claim Reward</button>
    </div>
  );

  if (state==="lost") return (
    <div className="page tac">
      <div className="fs48 mb12">💀</div>
      <div className="fd fw7 fs24 cr mb8">DEFEATED</div>
      <div className="fs14 cdm mb16">The boss was too powerful this time...</div>
      <div className="g2" style={{maxWidth:300,margin:"0 auto 20px"}}>
        <button className="btn bgh" onClick={()=>{setWithHints(false);startBattle();}}>⚔️ Retry</button>
        <button className="btn bp2" onClick={()=>{setWithHints(true);startBattle();}}>💡 Retry + Hints</button>
      </div>
    </div>
  );

  if (state==="battle" && q) return (
    <div className="page">
      <div className="rowf bw mb12">
        <div className="fd fw7 fs14">{BOSS.emoji} {BOSS.name}</div>
        <div className="fm fs14 blink" style={{color:timerColor}}>{timeLeft}s</div>
      </div>

      {/* Boss HP */}
      <div className="mb4"><div className="rowf bw mb4"><span className="fm fs11 cr">BOSS HP</span><span className="fm fs11 cr">{bossHP}%</span></div>
        <div className="boss-hp"><div className="boss-hpf" style={{width:`${bossHP}%`}}/></div></div>

      {/* Player HP */}
      <div className="mb16"><div className="rowf bw mb4"><span className="fm fs11 cgr">YOUR HP</span><span className="fm fs11 cgr">{playerHP}%</span></div>
        <div className="xpbar"><div className="xpfill" style={{width:`${playerHP}%`,background:"linear-gradient(90deg,var(--gr),#00a060)"}}/></div></div>

      <div className="rowf bw mb12">
        <span className="fm fs12 cdm">Q{current+1}/5</span>
        <span className="badge bdgr">HARD</span>
      </div>

      <div className="card mb12">
        <div className="fs14" style={{lineHeight:1.7}}>{q.q}</div>
      </div>

      <div className="colc g8 mb12">
        {q.options.map((opt,i)=>(
          <button key={i} className={`opt${revealed?(i===q.answer?" ok":i===selected?" ng":""):""}`}
            onClick={()=>attack(i)} disabled={revealed}>
            <span className="fm fs12 cdm">{String.fromCharCode(65+i)})</span>
            <span>{opt.replace(/^[A-D]\)\s*/,"")}</span>
          </button>
        ))}
      </div>

      {revealed && <button className="btn bc w100" onClick={nextQ}>{current<4?"⚔️ Next Attack":"⚡ Final Strike"}</button>}
    </div>
  );

  return (
    <div className="page">
      <div className="pt">👹 BOSS BATTLE</div>
      <div className="card mb16 tac" style={{background:"linear-gradient(135deg,#1a0820,#0d0515)",border:"1px solid rgba(168,85,247,.25)"}}>
        <div className="fs48 mb8 bounce">👹</div>
        <div className="fd fw7 fs20 cp mb4">OMEGA MIND</div>
        <div className="fs13 cdm mb12">A timed challenge with 5 hard questions. Defeat the boss to earn major XP!</div>
        <div className="rowf ctr g8">
          <span className="badge bdgr">5 Hard Questions</span>
          <span className="badge bdgp">90 Seconds</span>
          <span className="badge bdgg">+300 XP</span>
        </div>
      </div>

      <div className="sl">SELECT BATTLE TOPIC</div>
      <select className="mb16" value={topic} onChange={e=>setTopic(e.target.value)}>
        {["General Knowledge","Mathematics","Science","History","Geography","Computer Science","Literature","Economics"].map(t=>(
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      {error && <div className="fm fs12 cr mb12">{error}</div>}

      <button className="btn br2 w100" style={{justifyContent:"center",padding:14}} onClick={startBattle}>
        ⚔️ Start Boss Battle
      </button>

      <div className="div"/>
      <div className="sl">BATTLE RULES</div>
      <div className="g2">
        {[
          {icon:"💥",t:"Deal 20 damage per correct answer"},
          {icon:"🛡️",t:"Take 25 damage per wrong answer"},
          {icon:"⏱️",t:"90 second time limit — don't hesitate!"},
          {icon:"🔄",t:"Retry with hints if you lose"},
        ].map(r=><div key={r.t} className="card-s rowf g8"><span className="fs18">{r.icon}</span><span className="fs13">{r.t}</span></div>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ACHIEVEMENTS PAGE
// ═══════════════════════════════════════════════════════
function AchievementsPage() {
  const [filter, setFilter] = useState("all");
  const unlocked = ACHIEVEMENTS_DATA.filter(a=>a.unlocked).length;
  const filtered = ACHIEVEMENTS_DATA.filter(a=>filter==="all"?true:filter==="unlocked"?a.unlocked:!a.unlocked);

  return (
    <div className="page">
      <div className="pt">🏅 ACHIEVEMENTS</div>
      <div className="rowf bw mb16">
        <div className="rowf g8">
          {["all","unlocked","locked"].map(f=>(
            <button key={f} className={`btn ${filter===f?"bc":"bgh"}`} style={{padding:"7px 14px"}} onClick={()=>setFilter(f)}>
              {f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>
        <span className="badge bdgg">{unlocked}/{ACHIEVEMENTS_DATA.length} Unlocked</span>
      </div>

      <div className="xpbar mb20" style={{height:10,borderRadius:6}}>
        <div className="xpfill" style={{width:`${unlocked/ACHIEVEMENTS_DATA.length*100}%`,background:"linear-gradient(90deg,var(--g),var(--o))"}}/>
      </div>

      <div className="g4">
        {filtered.map(a=>(
          <div key={a.id} className={`ach-card ${a.unlocked?"un":"lk"}`} title={a.desc}>
            <div className="fs28 mb8">{a.hidden&&!a.unlocked?"?":a.icon}</div>
            <div className="fd fw7 fs11 mb4" style={{color:a.unlocked?"var(--g)":"var(--dm)"}}>{a.hidden&&!a.unlocked?"Hidden":a.name}</div>
            <div className="fs11 cdm mb8">{a.hidden&&!a.unlocked?"Unlock to reveal":a.desc}</div>
            {a.unlocked && <span className="badge bdgg fs10">+{a.xp} XP</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MISSIONS PAGE
// ═══════════════════════════════════════════════════════
function MissionsPage({addXP,showToast}) {
  const [missions, setMissions] = useState(DAILY_MISSIONS_DATA);
  const [quests] = useState(WEEKLY_QUESTS_DATA);
  const [spinning, setSpinning] = useState(false);
  const [spinDeg, setSpinDeg] = useState(0);
  const [spinResult, setSpinResult] = useState(null);
  const [tab, setTab] = useState("daily");

  const completeMission = (id) => {
    setMissions(prev=>prev.map(m=>m.id===id?{...m,done:true}:m));
    const m = missions.find(x=>x.id===id);
    if (m&&!m.done) { addXP(m.xp); showToast(`+${m.xp} XP — Mission complete!`); }
  };

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true); setSpinResult(null);
    const segments = SPIN_CHALLENGES.length;
    const extra = Math.floor(Math.random()*segments);
    const totalDeg = 1440 + extra*(360/segments);
    setSpinDeg(prev=>prev+totalDeg);
    setTimeout(()=>{
      setSpinning(false);
      setSpinResult(SPIN_CHALLENGES[extra % segments]);
    },3000);
  };

  const segAngle = 360/SPIN_CHALLENGES.length;

  return (
    <div className="page">
      <div className="pt">📅 MISSIONS</div>
      <div className="rowf g8 mb16">
        {["daily","weekly","spin"].map(t=>(
          <button key={t} className={`btn ${tab===t?"bc":"bgh"}`} style={{padding:"7px 14px"}} onClick={()=>setTab(t)}>
            {t==="daily"?"Daily":""}
            {t==="weekly"?"Weekly":""}
            {t==="spin"?"🎲 Random":""}
          </button>
        ))}
      </div>

      {tab==="daily" && (
        <div>
          <div className="sl">DAILY MISSIONS — RESET IN 6H 32M</div>
          {missions.map(m=>(
            <div key={m.id} className="card mb8 rowf bw">
              <div className="rowf g12">
                <span className="fs20">{m.icon}</span>
                <div>
                  <div className="fs14 mb4" style={{textDecoration:m.done?"line-through":"none",opacity:m.done?.6:1}}>{m.task}</div>
                  <span className={`badge ${m.done?"bdggr":"bdgg"}`}>{m.done?"Completed":`+${m.xp} XP`}</span>
                </div>
              </div>
              {!m.done && <button className="btn bc" style={{padding:"7px 14px"}} onClick={()=>completeMission(m.id)}>Complete</button>}
              {m.done && <span className="fs20">✅</span>}
            </div>
          ))}
        </div>
      )}

      {tab==="weekly" && (
        <div>
          <div className="sl">WEEKLY QUESTS — RESET IN 3D 14H</div>
          {quests.map(q=>(
            <div key={q.id} className="card mb8">
              <div className="rowf bw mb8">
                <div className="rowf g12">
                  <span className="fs20">{q.icon}</span>
                  <div className="fd fw7 fs13">{q.task}</div>
                </div>
                <span className="badge bdgg">+{q.xp} XP</span>
              </div>
              <div className="rowf bw mb4">
                <span className="fm fs11 cdm">Progress</span>
                <span className="fm fs11 cc">{q.prog}/{q.total}</span>
              </div>
              <div className="xpbar"><div className="xpfill" style={{width:`${q.prog/q.total*100}%`,background:"linear-gradient(90deg,var(--p),var(--b))"}}/></div>
            </div>
          ))}
        </div>
      )}

      {tab==="spin" && (
        <div className="tac">
          <div className="sl">SPIN FOR A RANDOM CHALLENGE</div>

          {/* Wheel */}
          <div style={{position:"relative",width:260,height:260,margin:"0 auto 20px",overflow:"visible"}}>
            <svg width="260" height="260" viewBox="-130 -130 260 260"
              style={{transform:`rotate(${spinDeg}deg)`,transition:spinning?"transform 3s cubic-bezier(.17,.67,.12,1)":"none",display:"block"}}>
              {SPIN_CHALLENGES.map((seg,i)=>{
                const startA=(i*segAngle-90)*Math.PI/180;
                const endA=((i+1)*segAngle-90)*Math.PI/180;
                const r=120;
                const x1=r*Math.cos(startA),y1=r*Math.sin(startA);
                const x2=r*Math.cos(endA),y2=r*Math.sin(endA);
                const mx=80*Math.cos((startA+endA)/2),my=80*Math.sin((startA+endA)/2);
                return(
                  <g key={i}>
                    <path d={`M0,0 L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={seg.color} stroke="var(--bg)" strokeWidth="2"/>
                    <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize="8" fontFamily="'Space Mono',monospace" fontWeight="700">
                      +{seg.xp}
                    </text>
                  </g>
                );
              })}
              <circle cx="0" cy="0" r="20" fill="var(--card)" stroke="var(--bdr)" strokeWidth="2"/>
            </svg>
            {/* Pointer */}
            <div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",fontSize:22}}>▼</div>
          </div>

          <button className="btn bc mb16" style={{padding:"12px 32px"}} onClick={spinWheel} disabled={spinning}>
            {spinning?"Spinning...":"🎲 Spin!"}
          </button>

          {spinResult && (
            <div className="card" style={{border:`1px solid ${spinResult.color}30`,background:`${spinResult.color}08`}}>
              <div className="fd fw7 fs14 mb4" style={{color:spinResult.color}}>YOUR CHALLENGE</div>
              <div className="fs15 mb8">{spinResult.task}</div>
              <span className="badge bdgg">+{spinResult.xp} XP Reward</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// FOCUS MODE (POMODORO)
// ═══════════════════════════════════════════════════════
function FocusPage({addXP,showToast}) {
  const [phase, setPhase] = useState("work"); // work | break | longBreak
  const [running, setRunning] = useState(false);
  const [sec, setSec] = useState(25*60);
  const [sessions, setSessions] = useState(0);
  const [penalties, setPenalties] = useState(0);
  const timerRef = useRef(null);

  const durations = {work:25*60,break:5*60,longBreak:15*60};
  const total = durations[phase];
  const pct = sec/total;
  const circumference = 2*Math.PI*90;
  const dashOffset = circumference*(1-pct);

  useEffect(()=>{
    if (running) {
      timerRef.current = setInterval(()=>{
        setSec(s=>{
          if(s<=1){
            clearInterval(timerRef.current);
            setRunning(false);
            if(phase==="work"){
              const ns=sessions+1;
              setSessions(ns);
              addXP(50);
              showToast("🎯 Pomodoro complete! +50 XP");
              setPhase(ns%4===0?"longBreak":"break");
              setSec(ns%4===0?durations.longBreak:durations.break);
            } else {
              setPhase("work");
              setSec(durations.work);
            }
            return 0;
          }
          return s-1;
        });
      },1000);
    }
    return ()=>clearInterval(timerRef.current);
  },[addXP,durations.break,durations.longBreak,durations.work,phase,running,sessions,showToast]);

  const toggle = ()=>setRunning(r=>!r);
  const reset = ()=>{setRunning(false);setSec(durations[phase]);};
  const changePhase = (p)=>{setRunning(false);setPhase(p);setSec(durations[p]);};

  const fmt = (s)=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const phaseColors = {work:"var(--c)",break:"var(--gr)",longBreak:"var(--p)"};

  return (
    <div className="page">
      <div className="pt">⏱️ FOCUS MODE</div>
      <div className="rowf ctr g8 mb20">
        {[["work","🎯 Work"],["break","☕ Break"],["longBreak","💤 Long Break"]].map(([p,l])=>(
          <button key={p} className={`btn ${phase===p?"bc":"bgh"}`} style={{padding:"7px 14px"}} onClick={()=>changePhase(p)}>{l}</button>
        ))}
      </div>

      {/* Ring Timer */}
      <div className="tac mb20">
        <svg width="220" height="220" viewBox="0 0 220 220" style={{display:"block",margin:"0 auto"}}>
          <circle cx="110" cy="110" r="90" className="pomo-track"/>
          <circle cx="110" cy="110" r="90" className="pomo-prog pomo-ring"
            stroke={phaseColors[phase]}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}/>
          <text x="110" y="100" textAnchor="middle" fill="var(--tx)" fontFamily="'Orbitron',sans-serif" fontWeight="700" fontSize="34">{fmt(sec)}</text>
          <text x="110" y="128" textAnchor="middle" fill="var(--dm)" fontFamily="'Space Mono',monospace" fontSize="12">
            {phase==="work"?"FOCUS":phase==="break"?"SHORT BREAK":"LONG BREAK"}
          </text>
          <text x="110" y="148" textAnchor="middle" fill={phaseColors[phase]} fontFamily="'Space Mono',monospace" fontSize="11">
            Session {sessions+1}
          </text>
        </svg>
        <div className="rowf ctr g12 mt16">
          <button onClick={reset} style={{width:46,height:46,borderRadius:"50%",border:"1px solid var(--bdr)",background:"var(--card2)",cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>⟳</button>
          <button onClick={toggle} style={{width:58,height:58,borderRadius:"50%",border:"none",background:`linear-gradient(135deg,${phaseColors[phase]},var(--b))`,cursor:"pointer",fontSize:22,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 16px ${phaseColors[phase]}30`}}>
            {running?"⏸":"▶"}
          </button>
          <button onClick={()=>{setPenalties(p=>p+1);}} style={{width:46,height:46,borderRadius:"50%",border:"1px solid var(--bdr)",background:"var(--card2)",cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>💀</button>
        </div>
      </div>

      <div className="g3 mb16">
        {[
          {icon:"✅",lbl:"Sessions",val:sessions,col:"var(--gr)"},
          {icon:"💀",lbl:"Interruptions",val:penalties,col:"var(--r)"},
          {icon:"⚡",lbl:"XP Earned",val:sessions*50,col:"var(--g)"},
        ].map(s=>(
          <div key={s.lbl} className="card tac">
            <div className="fs20 mb4">{s.icon}</div>
            <div className="fd fw7 fs22 mb4" style={{color:s.col}}>{s.val}</div>
            <div className="fm fs10 cdm">{s.lbl}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{border:"1px solid rgba(245,200,66,.2)",background:"rgba(245,200,66,.03)"}}>
        <div className="fd fw7 fs12 cg mb8">💡 FOCUS TIPS</div>
        <div className="fs13 cdm" style={{lineHeight:1.7}}>• Complete 4 sessions for a long break<br/>• Each session earns +50 XP<br/>• Interruptions cost XP — stay focused!<br/>• Turn off notifications during sessions</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// LEADERBOARD PAGE
// ═══════════════════════════════════════════════════════
function LeaderboardPage() {
  const [view, setView] = useState("global");
  const rankColors = {1:"var(--g)",2:"rgba(200,200,220,.7)",3:"rgba(205,127,50,1)"};

  return (
    <div className="page">
      <div className="pt">🏆 LEADERBOARD</div>
      <div className="rowf g8 mb16">
        {["global","weekly","friends"].map(v=>(
          <button key={v} className={`btn ${view===v?"bc":"bgh"}`} style={{padding:"7px 14px"}} onClick={()=>setView(v)}>
            {v.charAt(0).toUpperCase()+v.slice(1)}
          </button>
        ))}
      </div>

      {LEADERBOARD_DATA.map(row=>(
        <div key={row.rank} className={`lb-row ${row.me?"me":""}`}>
          <div className="fd fw7 fs14" style={{width:28,textAlign:"center",color:rankColors[row.rank]||"var(--dm)"}}>
            {row.rank<=3?["🥇","🥈","🥉"][row.rank-1]:row.rank}
          </div>
          <div style={{width:38,height:38,borderRadius:10,background:"var(--surf)",border:"1px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
            {row.av}
          </div>
          <div style={{flex:1}}>
            <div className="fd fw7 fs13 mb4">{row.name}{row.me&&<span className="badge bdgc" style={{marginLeft:8,fontSize:9}}>YOU</span>}</div>
            <div className="rowf g8">
              <span className="badge bdgp">Lv.{row.lvl}</span>
              <span className="badge bdgr">🔥{row.streak}</span>
            </div>
          </div>
          <div className="tar">
            <div className="fd fw7 fs14 cg">{row.xp.toLocaleString()}</div>
            <div className="fm fs10 cdm">XP</div>
          </div>
        </div>
      ))}

      <div className="div"/>
      <div className="sl">STUDY BUDDIES</div>
      {STUDY_BUDDIES.map(b=>(
        <div key={b.name} className="card mb8 rowf bw">
          <div className="rowf g12">
            <div style={{width:40,height:40,borderRadius:10,background:"var(--surf)",border:"1px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{b.av}</div>
            <div>
              <div className="fd fw7 fs13 mb4">{b.name}</div>
              <div className="rowf g6"><span className="badge bdgp">Lv.{b.lvl}</span>{b.goals.map(g=><span key={g} className="badge bdgc">{g}</span>)}</div>
            </div>
          </div>
          <button className="btn bc" style={{padding:"7px 14px"}}>Connect</button>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// JOURNAL PAGE
// ═══════════════════════════════════════════════════════
function JournalPage({showToast}) {
  const [entries, setEntries] = useState([
    {id:1,date:"Apr 20",learned:"Finished photosynthesis chapter. Light reactions make sense now.",hard:"Calvin cycle steps confusing.",mood:"😊"},
    {id:2,date:"Apr 19",learned:"Reviewed calculus derivatives. Chain rule clicked!",hard:"Integration by parts needs more practice.",mood:"⭐"},
  ]);
  const [form, setForm] = useState({learned:"",hard:"",mood:"😊"});
  const [open, setOpen] = useState(false);

  const save = () => {
    if(!form.learned.trim()) return;
    setEntries(prev=>[{id:Date.now(),date:"Today",...form},...prev]);
    setForm({learned:"",hard:"",mood:"😊"});
    setOpen(false);
    showToast("📖 Journal entry saved! +20 XP");
  };

  return (
    <div className="page">
      <div className="rowf bw mb16">
        <div className="pt" style={{margin:0}}>📖 STUDY JOURNAL</div>
        <button className="btn bc" onClick={()=>setOpen(o=>!o)}>+ New Entry</button>
      </div>

      {open && (
        <div className="card mb16" style={{border:"1px solid rgba(0,224,192,.2)"}}>
          <div className="sl">NEW ENTRY</div>
          <div className="mb12">
            <div className="fm fs11 cdm mb6">WHAT DID YOU LEARN TODAY?</div>
            <textarea rows={3} placeholder="Summarize your session..." value={form.learned} onChange={e=>setForm(f=>({...f,learned:e.target.value}))} style={{resize:"vertical"}}/>
          </div>
          <div className="mb12">
            <div className="fm fs11 cdm mb6">WHAT WAS DIFFICULT?</div>
            <textarea rows={2} placeholder="Areas that need more practice..." value={form.hard} onChange={e=>setForm(f=>({...f,hard:e.target.value}))} style={{resize:"vertical"}}/>
          </div>
          <div className="mb16">
            <div className="fm fs11 cdm mb6">MOOD</div>
            <div className="rowf g8">
              {["😊","⭐","😤","😴","🔥"].map(m=>(
                <button key={m} onClick={()=>setForm(f=>({...f,mood:m}))} style={{width:40,height:40,borderRadius:10,border:`1px solid ${form.mood===m?"var(--c)":"var(--bdr)"}`,background:form.mood===m?"rgba(0,224,192,.1)":"var(--surf)",cursor:"pointer",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>{m}</button>
              ))}
            </div>
          </div>
          <div className="rowf g8">
            <button className="btn bc" onClick={save}>Save Entry</button>
            <button className="btn bgh" onClick={()=>setOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="sl">PREVIOUS ENTRIES</div>
      {entries.map(e=>(
        <div key={e.id} style={{padding:14,background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:10,marginBottom:10}}>
          <div className="rowf bw mb8">
            <div className="rowf g8">
              <span className="fm fs12 cdm">{e.date}</span>
              <span className="fs16">{e.mood}</span>
            </div>
            <span className="badge bdgc">Reviewed</span>
          </div>
          <div className="mb8">
            <div className="fm fs10 cdm mb4">LEARNED</div>
            <div className="fs13" style={{lineHeight:1.6}}>{e.learned}</div>
          </div>
          {e.hard && <div>
            <div className="fm fs10 cr mb4">STRUGGLED WITH</div>
            <div className="fs13 cr" style={{opacity:.8}}>{e.hard}</div>
          </div>}
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ANALYTICS PAGE
// ═══════════════════════════════════════════════════════
function AnalyticsPage() {
  const weeks = [];
  for(let i=0;i<26;i++) weeks.push(HEATMAP_DATA.slice(i*7,(i+1)*7));

  const topicPerf = [
    {topic:"Mathematics",acc:92,time:"4.2h",trend:"↑"},
    {topic:"Science",acc:78,time:"3.1h",trend:"↑"},
    {topic:"History",acc:85,time:"2.8h",trend:"→"},
    {topic:"Literature",acc:65,time:"1.5h",trend:"↓"},
    {topic:"Geography",acc:88,time:"2.2h",trend:"↑"},
  ];

  return (
    <div className="page">
      <div className="pt">📊 ANALYTICS</div>

      <div className="g4 mb20">
        {[
          {lbl:"Study Days",val:94,suf:"",icon:"📅",col:"var(--c)"},
          {lbl:"Avg Accuracy",val:82,suf:"%",icon:"🎯",col:"var(--gr)"},
          {lbl:"Total Hours",val:47,suf:"h",icon:"⏱️",col:"var(--g)"},
          {lbl:"Questions",val:340,suf:"",icon:"❓",col:"var(--p)"},
        ].map(s=>(
          <div key={s.lbl} className="card rel ovh">
            <div className="statbar" style={{background:`linear-gradient(90deg,${s.col},transparent)`}}/>
            <div className="fs16 mb4">{s.icon}</div>
            <div className="fd fw7 fs22" style={{color:s.col}}>{s.val}<span className="fs12">{s.suf}</span></div>
            <div className="fm fs10 cdm">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Heatmap */}
      <div className="sl">STUDY ACTIVITY — LAST 6 MONTHS</div>
      <div className="card mb16" style={{overflowX:"auto"}}>
        <div style={{display:"flex",gap:3,padding:"4px 0",minWidth:360}}>
          {weeks.map((week,wi)=>(
            <div key={wi} style={{display:"flex",flexDirection:"column",gap:3}}>
              {week.map((cell,di)=>(
                <div key={di} className="hmc" style={{background:heatColor(cell.level),border:`1px solid rgba(255,255,255,.04)`}}
                  title={`${cell.date}: Level ${cell.level} activity`}/>
              ))}
            </div>
          ))}
        </div>
        <div className="rowf g8 mt8" style={{justifyContent:"flex-end"}}>
          <span className="fm fs10 cdm">Less</span>
          {[0,1,2,3,4].map(l=><div key={l} className="hmc" style={{background:heatColor(l),border:"1px solid rgba(255,255,255,.04)"}}/>)}
          <span className="fm fs10 cdm">More</span>
        </div>
      </div>

      {/* Topic Performance */}
      <div className="sl">TOPIC-WISE PERFORMANCE</div>
      <div className="card mb16">
        {topicPerf.map((t,i)=>(
          <div key={t.topic} style={{marginBottom:i<topicPerf.length-1?16:0}}>
            <div className="rowf bw mb6">
              <div className="rowf g8">
                <span className="fs13">{t.topic}</span>
                <span style={{fontSize:14,color:t.trend==="↑"?"var(--gr)":t.trend==="↓"?"var(--r)":"var(--g)"}}>{t.trend}</span>
              </div>
              <div className="rowf g8">
                <span className="fm fs11 cdm">{t.time}</span>
                <span className="fm fs12 fw7" style={{color:t.acc>=80?"var(--gr)":t.acc>=60?"var(--g)":"var(--r)"}}>{t.acc}%</span>
              </div>
            </div>
            <div className="xpbar">
              <div className="xpfill" style={{width:`${t.acc}%`,background:t.acc>=80?"linear-gradient(90deg,var(--gr),#00a060)":t.acc>=60?"linear-gradient(90deg,var(--g),var(--o))":"linear-gradient(90deg,var(--r),#c00)"}}/>
            </div>
          </div>
        ))}
      </div>

      {/* Burnout Alert */}
      <div className="card" style={{border:"1px solid rgba(255,79,107,.2)",background:"rgba(255,79,107,.04)"}}>
        <div className="rowf g12">
          <span className="fs24">📉</span>
          <div>
            <div className="fd fw7 fs12 cr mb4">BURNOUT DETECTION</div>
            <div className="fs13" style={{lineHeight:1.6}}>Your performance dipped 12% over the last 3 days. Consider taking a light study day or a proper break — your streak shield will cover you!</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════
function StudyQuestApp() {
  const [page, setPage] = useState("dashboard");
  const [user, setUser] = useState({xp:1240,level:5,streak:7,shields:2,coins:340,title:"Scholar"});
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const { profile, user: authUser, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const addXP = useCallback((amount) => {
    setUser(prev=>{
      const newXP = prev.xp+amount;
      const newLvl = Math.floor(newXP/400)+1;
      return {...prev,xp:newXP,level:Math.max(newLvl,prev.level)};
    });
  },[]);

  const showToast = useCallback((msg,color) => {
    clearTimeout(toastTimer.current);
    setToast({msg,color});
    toastTimer.current = setTimeout(()=>setToast(null),3000);
  },[]);

  const nav = [
    {id:"dashboard",icon:"🏠",lbl:"Home"},
    {id:"test",icon:"🧠",lbl:"AI Test"},
    {id:"skillTree",icon:"🌳",lbl:"Skill Tree"},
    {id:"bossBattle",icon:"👹",lbl:"Boss Battle"},
    {id:"achievements",icon:"🏅",lbl:"Achievements"},
    {id:"missions",icon:"📅",lbl:"Missions"},
    {id:"focus",icon:"⏱️",lbl:"Focus"},
    {id:"leaderboard",icon:"🏆",lbl:"Rankings"},
    {id:"journal",icon:"📖",lbl:"Journal"},
    {id:"analytics",icon:"📊",lbl:"Analytics"},
  ];

  const props = {addXP,showToast};
  const pages = {
    dashboard:<DashboardPage user={user} {...props} setPage={setPage}/>,
    test:<AITestPage {...props} authUser={authUser}/>,
    skillTree:<SkillTreePage {...props}/>,
    bossBattle:<BossBattlePage {...props} authUser={authUser}/>,
    achievements:<AchievementsPage/>,
    missions:<MissionsPage {...props}/>,
    focus:<FocusPage {...props}/>,
    leaderboard:<LeaderboardPage user={user}/>,
    journal:<JournalPage {...props}/>,
    analytics:<AnalyticsPage user={user}/>,
  };
  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <nav className="sb">
          <div className="sb-logo">⚡</div>
          {nav.map(n=>(
            <button key={n.id} className={`nb ${page===n.id?"act":""}`} title={n.lbl} onClick={()=>setPage(n.id)}>
              {n.icon}
            </button>
          ))}
          <div className="sb-lv">{user.level}</div>
        </nav>
        <main className="main">
          <div className="rowf bw mb16" style={{ gap: 12 }}>
            <div className="rowf g8">
              <span className="badge bdgc">Signed in</span>
              <span className="fm fs12 cdm">{profile?.displayName || authUser?.displayName || "Scholar"}</span>
              <span className="fm fs11 cdm">{profile?.email || authUser?.email}</span>
            </div>
            <button className="btn bgh" onClick={handleLogout}>Logout</button>
          </div>
          <div key={page}>{pages[page]}</div>
        </main>
        {toast && <Toast msg={toast.msg} color={toast.color}/>}
      </div>
    </>
  );
}
