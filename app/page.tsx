
"use client";

import { useState } from "react";
import {
  Search, Trophy, Swords, Target, Crosshair, Activity,
  ChevronRight, ChevronDown, Clock3, Gamepad2, Menu, X,
  TrendingUp, Shield, Flame, Map, BarChart3, Medal
} from "lucide-react";

const tabs = [
  { id: "overview", label: "전적 검색", icon: Search },
  { id: "agents", label: "요원", icon: Crosshair },
  { id: "maps", label: "맵", icon: Map },
  { id: "weapons", label: "무기", icon: Swords },
  { id: "leaderboard", label: "순위표", icon: Trophy },
];

const matches = [
  { map: "어센트", agent: "제트", result: "승리", score: "13 : 8", kd: "24 / 16 / 7", acs: 286, hs: "32%", time: "오늘 14:32", win: true },
  { map: "로터스", agent: "레이나", result: "패배", score: "10 : 13", kd: "19 / 18 / 4", acs: 231, hs: "27%", time: "오늘 13:51", win: false },
  { map: "바인드", agent: "제트", result: "승리", score: "13 : 6", kd: "21 / 11 / 9", acs: 312, hs: "38%", time: "어제 22:14", win: true },
  { map: "선셋", agent: "오멘", result: "승리", score: "13 : 11", kd: "17 / 14 / 12", acs: 204, hs: "24%", time: "어제 21:28", win: true },
  { map: "아이스박스", agent: "제트", result: "패배", score: "9 : 13", kd: "16 / 19 / 3", acs: 188, hs: "21%", time: "어제 20:40", win: false },
];

const stats = [
  { label: "승률", value: "64.8", unit: "%", change: "+4.2%", icon: Trophy },
  { label: "평균 전투 점수", value: "244", unit: "ACS", change: "+12", icon: Swords },
  { label: "K/D 비율", value: "1.42", unit: "", change: "+0.08", icon: Target },
  { label: "헤드샷 비율", value: "28.6", unit: "%", change: "-1.3%", icon: Crosshair },
];

const agents = [
  { name: "제트", role: "타격대", games: 42, win: "71.4%", kd: "1.62", hs: "34%", color: "bg-sky-400" },
  { name: "레이나", role: "타격대", games: 28, win: "64.2%", kd: "1.48", hs: "31%", color: "bg-purple-400" },
  { name: "오멘", role: "전략가", games: 19, win: "57.8%", kd: "1.21", hs: "26%", color: "bg-indigo-400" },
  { name: "소바", role: "척후대", games: 14, win: "57.1%", kd: "1.18", hs: "29%", color: "bg-blue-400" },
  { name: "세이지", role: "감시자", games: 11, win: "54.5%", kd: "0.98", hs: "22%", color: "bg-emerald-400" },
];

const maps = [
  { name: "어센트", games: 28, win: 71, attack: 68, defense: 74 },
  { name: "바인드", games: 22, win: 68, attack: 65, defense: 71 },
  { name: "로터스", games: 19, win: 53, attack: 61, defense: 45 },
  { name: "선셋", games: 17, win: 59, attack: 63, defense: 55 },
  { name: "아이스박스", games: 14, win: 43, attack: 48, defense: 38 },
];

const weapons = [
  { name: "밴달", kills: 428, hs: 32, accuracy: 24 },
  { name: "팬텀", kills: 216, hs: 29, accuracy: 22 },
  { name: "셰리프", kills: 92, hs: 48, accuracy: 19 },
  { name: "오퍼레이터", kills: 74, hs: 67, accuracy: 31 },
  { name: "고스트", kills: 58, hs: 41, accuracy: 21 },
];

const ranks = [
  { rank: 1, name: "siho#KR1", tier: "불멸 3", rr: 892, kd: "1.82" },
  { rank: 2, name: "RedAim#KR1", tier: "불멸 3", rr: 841, kd: "1.74" },
  { rank: 3, name: "Ace#KR1", tier: "불멸 2", rr: 798, kd: "1.69" },
  { rank: 4, name: "OneTap#KR1", tier: "불멸 2", rr: 764, kd: "1.61" },
  { rank: 5, name: "Ghost#KR1", tier: "불멸 1", rr: 723, kd: "1.58" },
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-7">
      <div className="text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]">{eyebrow}</div>
      <h2 className="mt-3 text-2xl font-black tracking-tight md:text-3xl">{title}</h2>
    </div>
  );
}

function StatCard({ stat }: { stat: typeof stats[number] }) {
  const Icon = stat.icon;
  return (
    <div className="group relative border border-white/10 bg-[#111] p-5 transition hover:border-red-500/50">
      <div className="absolute left-0 top-0 h-px w-0 bg-[#ed1c2e] transition-all group-hover:w-full" />
      <div className="flex items-center justify-between text-xs text-neutral-500">
        {stat.label}<Icon size={17} className="text-[#ed1c2e]" />
      </div>
      <div className="mt-6 text-3xl font-black">{stat.value}<span className="ml-1 text-xs text-neutral-600">{stat.unit}</span></div>
      <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-[#ed1c2e]">
        <TrendingUp size={12}/>{stat.change}
        <span className="ml-1 font-normal text-neutral-700">샘플 비교값</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [searched, setSearched] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  function searchPlayer() {
    if (!query.trim()) {
      setNotice("라이엇 ID를 입력해 주세요.");
      return;
    }
    if (!/^.+#.+$/.test(query.trim())) {
      setNotice("닉네임과 태그를 함께 입력해 주세요. 예: Player#KR1");
      return;
    }
    setSearched(true);
    setNotice("현재는 디자인 데모입니다. 실제 계정 전적은 Riot API 승인 후 조회할 수 있습니다.");
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white selection:bg-red-500/30">
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080808]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1480px] items-center justify-between px-5 md:px-10">
          <button onClick={() => setActiveTab("overview")} className="flex items-center gap-3 text-left">
            <div className="flex h-11 w-11 items-center justify-center bg-[#ed1c2e] text-2xl font-black italic shadow-[0_0_25px_#ed1c2e44]">S</div>
            <div>
              <div className="text-xl font-black">시호<span className="text-[#ed1c2e]">.gg</span></div>
              <div className="text-[9px] font-bold tracking-[0.3em] text-neutral-600">VALORANT INTELLIGENCE</div>
            </div>
          </button>
          <div className="hidden items-center gap-2 text-[9px] font-bold tracking-widest text-neutral-600 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse bg-[#ed1c2e]"/> SYSTEM ONLINE
          </div>
          <button className="border border-white/10 p-2 md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
        <nav className="mx-auto hidden max-w-[1480px] px-5 md:block md:px-10">
          <div className="flex gap-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 border-b-2 px-2 pb-4 pt-2 text-xs font-bold transition ${active ? "border-[#ed1c2e] text-white" : "border-transparent text-neutral-500 hover:text-white"}`}
                >
                  <Icon size={15} className={active ? "text-[#ed1c2e]" : ""}/>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
        {mobileMenu && (
          <nav className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#101010] p-4 md:hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => { setActiveTab(tab.id); setMobileMenu(false); }} className={`flex items-center gap-2 border p-3 text-xs font-bold ${activeTab === tab.id ? "border-red-500/50 bg-red-500/10 text-white" : "border-white/10 text-neutral-500"}`}>
                  <Icon size={15}/>{tab.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <div className="mx-auto max-w-[1480px] px-5 pb-20 md:px-10">
        {activeTab === "overview" && (
          <>
            <section className="relative border-b border-white/[0.08] py-16 md:py-20">
              <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 bg-red-600/[0.10] blur-[130px]"/>
              <div className="relative">
                <div className="mb-7 flex items-center gap-3 text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]"><span className="h-px w-8 bg-[#ed1c2e]"/> PLAYER INTELLIGENCE PLATFORM</div>
                <h1 className="text-5xl font-black leading-[1.05] tracking-[-0.06em] md:text-7xl">READ THE<br/><span className="text-[#ed1c2e]">GAME.</span> OWN THE MOMENT.</h1>
                <p className="mt-7 max-w-xl text-sm leading-7 text-neutral-500">단순한 전적을 넘어, 모든 교전과 움직임을 데이터로 분석하다.<br/>당신의 다음 승리를 위한 플레이 인텔리전스.</p>
              </div>
              <div className="relative mt-12 max-w-4xl border border-white/[0.12] bg-[#111] p-5 md:p-8">
                <div className="absolute left-0 top-0 h-1 w-24 bg-[#ed1c2e]"/>
                <div className="mb-6 flex items-center justify-between">
                  <div><div className="text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]">PLAYER DATABASE / KR</div><h2 className="mt-2 text-xl font-black">플레이어 전적 검색</h2></div>
                  <div className="flex items-center gap-2 border border-white/10 px-3 py-2 text-[10px] font-bold text-neutral-400"><span className="h-1.5 w-1.5 bg-[#ed1c2e]"/> KOREA <ChevronDown size={13}/></div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex min-w-0 flex-1 items-center gap-3 border border-white/10 bg-[#080808] px-5 py-4 focus-within:border-[#ed1c2e]">
                    <Search size={19} className="shrink-0 text-[#ed1c2e]"/>
                    <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && searchPlayer()} placeholder="라이엇 ID 입력 (예: Player#KR1)" className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-700"/>
                  </div>
                  <button onClick={searchPlayer} className="bg-[#ed1c2e] px-8 py-4 text-xs font-black tracking-widest transition hover:bg-red-500">SEARCH PLAYER ↗</button>
                </div>
                <div className="mt-4 text-[9px] tracking-widest text-neutral-600">RIOT ID · NAME#TAG · KOREA SERVER</div>
              </div>
              {notice && <div className="mt-4 max-w-4xl border border-red-500/30 bg-red-500/[0.08] px-4 py-3 text-xs text-red-200">{notice}</div>}
              {searched && <div className="mt-3 max-w-4xl text-xs text-amber-300">검색 입력: {query} · 아래 통계는 샘플 데이터입니다.</div>}
            </section>

            <section className="pt-14">
              <SectionTitle eyebrow="01 / PLAYER PROFILE" title="플레이어 대시보드"/>
              <div className="mb-5 grid gap-6 border border-white/10 bg-[#111] p-6 md:grid-cols-2 md:p-8">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center border border-red-500/30 bg-red-500/10 text-[#ed1c2e]"><Trophy size={34}/></div>
                  <div><div className="text-[9px] font-bold tracking-widest text-neutral-600">CURRENT RANK · DEMO</div><div className="mt-2 text-2xl font-black">다이아몬드 <span className="text-[#ed1c2e]">2</span></div><div className="mt-3 h-1 w-48 bg-neutral-800"><div className="h-full w-[68%] bg-[#ed1c2e]"/></div><div className="mt-2 text-[10px] text-neutral-600">RR 68 / 다음 랭크까지 32 RR</div></div>
                </div>
                <div className="flex items-center gap-4 border-t border-white/10 pt-5 md:justify-end md:border-l md:border-t-0 md:pl-7 md:pt-0">
                  <div className="flex h-14 w-14 items-center justify-center bg-[#ed1c2e] text-xl font-black italic">S</div>
                  <div><div className="font-black">siho#KR1</div><div className="mt-1 text-xs text-neutral-600">샘플 플레이어 · 한국</div></div>
                  <Shield className="ml-auto text-neutral-600"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map((stat) => <StatCard key={stat.label} stat={stat}/>)}</div>
            </section>

            <section className="mt-16">
              <SectionTitle eyebrow="02 / RECENT MATCHES" title="최근 경기"/>
              <div className="border border-white/10 bg-[#111]">
                {matches.map((match, i) => (
                  <div key={i} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-white/[0.07] px-4 py-5 last:border-0 md:grid-cols-[1.5fr_0.7fr_1fr_0.5fr_0.5fr] md:px-6">
                    <div className="flex items-center gap-3"><div className={`h-10 w-1 ${match.win ? "bg-[#ed1c2e]" : "bg-neutral-700"}`}/><div><div className="text-sm font-black">{match.map}</div><div className="mt-1 text-[10px] text-neutral-600">{match.agent} · {match.time}</div></div></div>
                    <div><div className={`text-xs font-black ${match.win ? "text-[#ed1c2e]" : "text-neutral-500"}`}>{match.result}</div><div className="mt-1 text-xs">{match.score}</div></div>
                    <div className="hidden text-xs text-neutral-300 md:block">{match.kd}</div>
                    <div className="text-right text-xs font-bold md:text-left">{match.acs}<div className="text-[9px] text-neutral-700 md:hidden">ACS</div></div>
                    <div className="hidden text-xs text-neutral-400 md:block">{match.hs}</div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === "agents" && (
          <section className="pt-16">
            <SectionTitle eyebrow="03 / AGENT PERFORMANCE" title="요원 분석"/>
            <p className="mb-8 text-sm text-neutral-500">요원별 플레이 성적과 승률을 확인하세요. 모든 수치는 디자인 데모용 샘플입니다.</p>
            <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              <StatCard stat={{ label: "가장 많이 사용", value: "제트", unit: "", change: "42게임", icon: Crosshair }}/>
              <StatCard stat={{ label: "최고 승률", value: "71.4", unit: "%", change: "제트", icon: Trophy }}/>
              <StatCard stat={{ label: "최고 K/D", value: "1.62", unit: "", change: "제트", icon: Target }}/>
              <StatCard stat={{ label: "플레이 요원", value: "5", unit: "명", change: "샘플", icon: Gamepad2 }}/>
            </div>
            <div className="border border-white/10 bg-[#111]">
              <div className="grid grid-cols-[1.3fr_0.7fr_0.6fr] border-b border-white/10 px-5 py-4 text-[9px] font-bold tracking-widest text-neutral-600 md:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr_0.7fr]"><span>요원</span><span>게임</span><span>승률</span><span className="hidden md:block">K/D</span><span className="hidden md:block">헤드샷</span></div>
              {agents.map((a) => (
                <div key={a.name} className="grid grid-cols-[1.3fr_0.7fr_0.6fr] items-center border-b border-white/[0.07] px-5 py-5 last:border-0 md:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr_0.7fr]">
                  <div className="flex items-center gap-3"><div className={`h-9 w-1 ${a.color}`}/><div><div className="font-black">{a.name}</div><div className="mt-1 text-[10px] text-neutral-600">{a.role}</div></div></div>
                  <span className="text-xs text-neutral-400">{a.games}</span><span className="text-xs font-black text-[#ed1c2e]">{a.win}</span><span className="hidden text-xs md:block">{a.kd}</span><span className="hidden text-xs text-neutral-400 md:block">{a.hs}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "maps" && (
          <section className="pt-16">
            <SectionTitle eyebrow="04 / MAP INTELLIGENCE" title="맵 분석"/>
            <p className="mb-8 text-sm text-neutral-500">맵별 승률과 공격·수비 성적을 비교합니다. 샘플 데이터입니다.</p>
            <div className="grid gap-4 md:grid-cols-2">
              {maps.map((m) => (
                <div key={m.name} className="border border-white/10 bg-[#111] p-6">
                  <div className="flex items-center justify-between"><div><div className="text-xl font-black">{m.name}</div><div className="mt-1 text-[10px] text-neutral-600">{m.games} MATCHES</div></div><div className="text-right"><div className="text-3xl font-black text-[#ed1c2e]">{m.win}%</div><div className="text-[9px] text-neutral-600">WIN RATE</div></div></div>
                  <div className="mt-6 h-2 bg-neutral-800"><div className="h-full bg-[#ed1c2e]" style={{ width: `${m.win}%` }}/></div>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                    <div><div className="text-[9px] tracking-widest text-neutral-600">ATTACK</div><div className="mt-2 text-xl font-black">{m.attack}%</div></div>
                    <div><div className="text-[9px] tracking-widest text-neutral-600">DEFENSE</div><div className="mt-2 text-xl font-black">{m.defense}%</div></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "weapons" && (
          <section className="pt-16">
            <SectionTitle eyebrow="05 / WEAPON PERFORMANCE" title="무기 분석"/>
            <p className="mb-8 text-sm text-neutral-500">무기별 킬 수와 헤드샷 비율을 확인합니다. 샘플 데이터입니다.</p>
            <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-3">
              <StatCard stat={{ label: "최다 킬 무기", value: "밴달", unit: "", change: "428 KILLS", icon: Swords }}/>
              <StatCard stat={{ label: "최고 헤드샷", value: "오퍼", unit: "", change: "67%", icon: Crosshair }}/>
              <StatCard stat={{ label: "등록 무기", value: "5", unit: "", change: "샘플", icon: Target }}/>
            </div>
            <div className="border border-white/10 bg-[#111] p-5 md:p-7">
              <div className="mb-6 grid grid-cols-[1fr_0.6fr_0.6fr] text-[9px] font-bold tracking-widest text-neutral-600"><span>WEAPON</span><span>KILLS</span><span>HEADSHOT</span></div>
              {weapons.map((w) => (
                <div key={w.name} className="mb-7 last:mb-0">
                  <div className="grid grid-cols-[1fr_0.6fr_0.6fr] items-center text-sm"><span className="font-black">{w.name}</span><span>{w.kills}</span><span className="font-bold text-[#ed1c2e]">{w.hs}%</span></div>
                  <div className="mt-3 h-1.5 bg-neutral-800"><div className="h-full bg-[#ed1c2e]" style={{ width: `${w.kills / 500 * 100}%` }}/></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "leaderboard" && (
          <section className="pt-16">
            <SectionTitle eyebrow="06 / KOREA RANKINGS" title="한국 서버 순위표"/>
            <p className="mb-8 text-sm text-neutral-500">한국 서버 상위 플레이어 예시 화면입니다. 실제 순위 데이터가 아닙니다.</p>
            <div className="mb-5 flex items-center gap-3 border border-red-500/20 bg-red-500/[0.06] p-5">
              <Trophy className="text-[#ed1c2e]" size={25}/>
              <div><div className="text-sm font-black">KOREA COMPETITIVE</div><div className="mt-1 text-[10px] text-neutral-500">REGION · KR / SAMPLE LEADERBOARD</div></div>
            </div>
            <div className="border border-white/10 bg-[#111]">
              <div className="grid grid-cols-[0.4fr_1.4fr_0.8fr_0.6fr] border-b border-white/10 px-5 py-4 text-[9px] font-bold tracking-widest text-neutral-600"><span>#</span><span>PLAYER</span><span>RANK</span><span>RR</span></div>
              {ranks.map((p) => (
                <div key={p.rank} className="grid grid-cols-[0.4fr_1.4fr_0.8fr_0.6fr] items-center border-b border-white/[0.07] px-5 py-5 last:border-0">
                  <span className={`font-black ${p.rank === 1 ? "text-[#ed1c2e]" : "text-neutral-500"}`}>{String(p.rank).padStart(2, "0")}</span>
                  <div><div className="text-sm font-black">{p.name}</div><div className="mt-1 text-[9px] text-neutral-600">K/D {p.kd}</div></div>
                  <span className="text-xs font-bold">{p.tier}</span>
                  <span className="text-sm font-black text-[#ed1c2e]">{p.rr}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-[9px] tracking-widest text-neutral-600 md:flex-row md:items-center md:justify-between">
          <div className="text-xl font-black text-white">시호<span className="text-[#ed1c2e]">.gg</span></div>
          <span>NOT JUST STATS. SMARTER PLAY.</span>
          <span>© 2026 SIHO.GG · UNOFFICIAL FAN PROJECT</span>
        </footer>
      </div>
    </main>
  );
}
