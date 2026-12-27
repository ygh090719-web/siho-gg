 "use client";
import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, ChevronDown, Crosshair, Crown, Gamepad2, Gauge, Menu, Search, Shield, Swords, Target, Users, X, Zap } from "lucide-react";

const matches = [
 {map:"어센트",agent:"제트",result:"승리",score:"13 : 8",kd:"24 / 16 / 7",kda:"1.50",acs:286,hs:"32%",time:"오늘 14:32",win:true},
 {map:"로터스",agent:"레이나",result:"패배",score:"10 : 13",kd:"19 / 18 / 4",kda:"1.06",acs:231,hs:"27%",time:"오늘 13:51",win:false},
 {map:"바인드",agent:"제트",result:"승리",score:"13 : 6",kd:"21 / 11 / 9",kda:"1.91",acs:312,hs:"38%",time:"어제 22:14",win:true},
 {map:"선셋",agent:"오멘",result:"승리",score:"13 : 11",kd:"17 / 14 / 12",kda:"1.21",acs:204,hs:"24%",time:"어제 21:28",win:true},
 {map:"아이스박스",agent:"제트",result:"패배",score:"9 : 13",kd:"16 / 19 / 3",kda:"0.84",acs:188,hs:"21%",time:"어제 20:40",win:false}
];
const nav = [{label:"대시보드",icon:BarChart3},{label:"전적 검색",icon:Search},{label:"에임 분석",icon:Crosshair},{label:"프로 비교",icon:Crown},{label:"친구 비교",icon:Users}];
function Ring({value}:{value:number}) { return <div className="ring" style={{background:`conic-gradient(var(--cyan) ${value*3.6}deg, #202a3b 0deg)`}}><div><b>{value}</b><small>점</small></div></div> }
export default function Home(){
 const [query,setQuery]=useState(""); const [searched,setSearched]=useState(false); const [active,setActive]=useState("대시보드"); const [mobile,setMobile]=useState(false);
 const [notice,setNotice]=useState("");
 const avg=useMemo(()=>matches.reduce((a,m)=>a+m.acs,0)/matches.length,[]);
 function search(){ if(!query.trim()){setNotice("닉네임#태그를 입력해 주세요.");return;} setSearched(true);setNotice("현재는 UI 데모 데이터로 표시 중입니다. 실제 전적 연동은 Riot API 승인 및 서버 연결 후 활성화됩니다."); }
 return <main className="shell">
  <aside className={`sidebar ${mobile?"open":""}`}>
   <div className="brand"><div className="brand-mark">S<span>·</span></div><div><b>시호<span>.gg</span></b><small>VALORANT INTELLIGENCE</small></div><button className="close mobile-only" onClick={()=>setMobile(false)}><X size={18}/></button></div>
   <div className="side-label">WORKSPACE</div>
   {nav.map(({label,icon:Icon})=><button key={label} className={`nav-item ${active===label?"selected":""}`} onClick={()=>{setActive(label);setMobile(false);if(label!=="대시보드")setNotice(`${label} 화면은 다음 개발 단계에서 연결할 예정입니다.`);}}><Icon size={17}/><span>{label}</span>{label==="에임 분석"&&<i>NEW</i>}</button>)}
   <div className="side-label second">YOUR SPACE</div>
   <button className="nav-item" onClick={()=>setNotice("관심 플레이어 기능을 준비 중입니다.")}><Shield size={17}/><span>관심 플레이어</span></button>
   <button className="nav-item" onClick={()=>setNotice("최근 검색 기록이 여기에 표시됩니다.")}><Activity size={17}/><span>최근 검색</span></button>
   <div className="side-bottom"><div className="online"><span/> SYSTEM ONLINE</div><div className="version">시호.gg 베타 · v0.1.0</div></div>
  </aside>
  {mobile&&<div className="scrim" onClick={()=>setMobile(false)}/>}
  <section className="main">
   <header className="topbar"><button className="mobile-only menu" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">시호.gg <span>/</span> <b>{active}</b></div><div className="top-right"><span className="live-dot"/> LIVE DATA <button className="icon-btn" onClick={()=>setNotice("새로운 알림이 없습니다.")}><Bell size={17}/></button><div className="avatar">S</div></div></header>
   <div className="content">
    <div className="hero-row"><div><div className="eyebrow"><span/> PLAYER INTELLIGENCE PLATFORM</div><h1>당신의 플레이를<br/><em>데이터로 읽다.</em></h1><p className="sub">전적을 넘어, 승리의 패턴을 분석하는 새로운 방법.</p></div><div className="hero-art"><div className="orb orb1"/><div className="orb orb2"/><Crosshair className="hero-cross" size={100}/><span className="art-label">PRECISION / 001</span></div></div>
    <section className="search-panel"><div className="search-heading"><div><span className="eyebrow">PLAYER LOOKUP</span><h2>플레이어 전적 검색</h2></div><span className="region">KR <ChevronDown size={13}/></span></div><div className="searchbar"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()} placeholder="라이엇 ID 입력  (예: Player#KR1)"/><button onClick={search}>전적 검색 <span>↗</span></button></div><div className="search-foot"><span>⌘ ENTER</span> 닉네임과 태그를 함께 입력해 주세요.</div></section>
    {notice&&<div className="notice"><Zap size={15}/>{notice}<button onClick={()=>setNotice("")}><X size={14}/></button></div>}
    {searched&&<div className="demo-banner"><Activity size={16}/> 검색 요청: <b>{query}</b> — 현재 화면은 샘플 프로필입니다. 실제 계정 데이터가 아닙니다.</div>}
    <div className="section-head"><div><span className="eyebrow">OVERVIEW / SEASON 26</span><h2>플레이어 대시보드</h2></div><button className="period">최근 20경기 <ChevronDown size={14}/></button></div>
    <div className="profile-card"><div className="profile-left"><div className="rank-emblem"><Crown size={29}/></div><div><span className="muted-label">CURRENT RANK · DEMO</span><h3>다이아몬드 <span>2</span></h3><div className="rank-progress"><i/></div><small>RR 68 / 다음 랭크까지 32 RR</small></div></div><div className="profile-id"><div className="player-avatar">S</div><div><b>siho#KR1</b><small>샘플 플레이어 · KR</small></div><button onClick={()=>setNotice("프로필 공유 기능은 준비 중입니다.")}>프로필 공유 ↗</button></div></div>
    <div className="stats-grid">
     <div className="stat-card"><div className="stat-top">승률 <Activity size={16}/></div><div className="stat-value">64.8<span>%</span></div><div className="stat-foot positive"><ArrowUpRight size={14}/> +4.2% <small>지난 20경기 대비</small></div><div className="mini-bars">{[34,52,45,70,62,82,58,91,73,88,65,96].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></div>
     <div className="stat-card"><div className="stat-top">평균 전투 점수 <Swords size={16}/></div><div className="stat-value">244<span> ACS</span></div><div className="stat-foot positive"><ArrowUpRight size={14}/> +12 <small>지난 20경기 대비</small></div><div className="sparkline"><svg viewBox="0 0 180 44"><polyline points="0,34 20,26 40,30 60,13 80,23 100,9 120,17 140,7 160,15 180,3" fill="none" stroke="#4de2e8" strokeWidth="2"/></svg></div></div>
     <div className="stat-card"><div className="stat-top">K/D 비율 <Target size={16}/></div><div className="stat-value">1.42</div><div className="stat-foot positive"><ArrowUpRight size={14}/> +0.08 <small>지난 20경기 대비</small></div><div className="stat-line"><i style={{width:"71%"}}/></div></div>
     <div className="stat-card"><div className="stat-top">헤드샷 비율 <Crosshair size={16}/></div><div className="stat-value">28.6<span>%</span></div><div className="stat-foot negative"><ArrowDownRight size={14}/> -1.3% <small>지난 20경기 대비</small></div><div className="stat-line"><i style={{width:"57%"}}/></div></div>
    </div>
    <div className="lower-grid"><section className="panel match-panel"><div className="panel-head"><div><span className="eyebrow">MATCH HISTORY</span><h3>최근 경기</h3></div><button onClick={()=>setNotice("전체 경기 기록은 실제 API 연결 후 제공됩니다.")}>전체 보기 ↗</button></div><div className="match-list">{matches.map((m,i)=><div className="match" key={i}><div className={`result-bar ${m.win?"won":"lost"}`}/><div className="agent">{m.agent==="제트"?"風":m.agent==="레이나"?"R": "O"}</div><div className="match-info"><b>{m.map} <span>{m.agent}</span></b><small>{m.time} · 경쟁전</small></div><div className={`match-result ${m.win?"good":"bad"}`}>{m.result}<small>{m.score}</small></div><div className="match-kda"><b>{m.kd}</b><small>K / D / A</small></div><div className="match-acs"><b>{m.acs}</b><small>ACS</small></div><button className="more" onClick={()=>setNotice(`${m.map} 상세 경기 분석은 API 연동 후 열립니다.`)}>···</button></div>)}</div></section>
     <section className="panel aim-panel"><div className="panel-head"><div><span className="eyebrow">MECHANICS INDEX</span><h3>에임 퍼포먼스</h3></div><button onClick={()=>setActive("에임 분석")}>상세 ↗</button></div><div className="aim-center"><Ring value={82}/><div><b>상위 18%</b><small>샘플 지표 · 참고용</small></div></div><div className="aim-metrics"><div><span>헤드샷 정확도</span><b>28.6%</b></div><div><span>첫 교전 승률</span><b>61.2%</b></div><div><span>평균 피해량</span><b>146</b></div></div><div className="aim-tip"><Zap size={15}/><span><b>분석 인사이트</b><br/>에임 분석은 실제 라운드·교전 데이터 연동 후 제공됩니다.</span></div></section></div>
    <footer><div className="footer-brand">시호<span>.gg</span></div><span>NOT JUST STATS. SMARTER PLAY.</span><span>© 2026 SIHO.GG · UNOFFICIAL FAN PROJECT</span></footer>
   </div>
  </section>
 </main>
}
