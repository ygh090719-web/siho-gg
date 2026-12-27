
"use client";

import { useState } from "react";
import {
  Search, Crosshair, Trophy, Swords, Target, Activity,
  ChevronRight, ChevronDown, Zap, Shield, Menu, X,
  TrendingUp, Clock3, Gamepad2, Flame, ArrowUpRight
} from "lucide-react";

const matches = [
  { map: "어센트", agent: "제트", result: "승리", score: "13 : 8", kd: "24 / 16 / 7", acs: 286, hs: "32%", time: "오늘 14:32", win: true },
  { map: "로터스", agent: "레이나", result: "패배", score: "10 : 13", kd: "19 / 18 / 4", acs: 231, hs: "27%", time: "오늘 13:51", win: false },
  { map: "바인드", agent: "제트", result: "승리", score: "13 : 6", kd: "21 / 11 / 9", acs: 312, hs: "38%", time: "어제 22:14", win: true },
  { map: "선셋", agent: "오멘", result: "승리", score: "13 : 11", kd: "17 / 14 / 12", acs: 204, hs: "24%", time: "어제 21:28", win: true },
  { map: "아이스박스", agent: "제트", result: "패배", score: "9 : 13", kd: "16 / 19 / 3", acs: 188, hs: "21%", time: "어제 20:40", win: false }
];

const stats = [
  { label: "승률", value: "64.8", unit: "%", change: "+4.2%", icon: Trophy },
  { label: "평균 전투 점수", value: "244", unit: "ACS", change: "+12", icon: Swords },
  { label: "K/D 비율", value: "1.42", unit: "", change: "+0.08", icon: Target },
  { label: "헤드샷 비율", value: "28.6", unit: "%", change: "-1.3%", icon: Crosshair }
];

export default function Home() {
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
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white selection:bg-red-500/30">
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080808]/90 backdrop-blur-2xl">
        <div className="mx-auto flex h-[82px] max-w-[1480px] items-center justify-between px-5 md:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center bg-[#ed1c2e] text-2xl font-black italic text-white shadow-[0_0_25px_#ed1c2e44]">S</div>
            <div>
              <div className="text-xl font-black tracking-tight">시호<span className="text-[#ed1c2e]">.gg</span></div>
              <div className="text-[9px] font-bold tracking-[0.3em] text-neutral-500">VALORANT INTELLIGENCE</div>
            </div>
          </a>
          <nav className="hidden items-center gap-10 text-[11px] font-bold tracking-[0.15em] text-neutral-500 md:flex">
            <a href="#dashboard" className="transition hover:text-[#ed1c2e]">DASHBOARD</a>
            <a href="#matches" className="transition hover:text-[#ed1c2e]">MATCH HISTORY</a>
            <a href="#analysis" className="transition hover:text-[#ed1c2e]">ANALYSIS</a>
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-neutral-500 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse bg-[#ed1c2e]"/> SYSTEM ONLINE
            </span>
            <button className="border border-white/10 p-2 md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-white/10 bg-[#101010] px-6 py-4 md:hidden">
            <a href="#dashboard" onClick={() => setMobileMenu(false)} className="block py-3 text-xs font-bold tracking-widest">DASHBOARD</a>
            <a href="#matches" onClick={() => setMobileMenu(false)} className="block py-3 text-xs font-bold tracking-widest">MATCH HISTORY</a>
            <a href="#analysis" onClick={() => setMobileMenu(false)} className="block py-3 text-xs font-bold tracking-widest">ANALYSIS</a>
          </div>
        )}
      </header>

      <div className="mx-auto max-w-[1480px] px-5 pb-20 md:px-10">
        <section className="relative border-b border-white/[0.08] py-20 md:py-28">
          <div className="pointer-events-none absolute -right-20 top-0 h-[450px] w-[450px] bg-red-600/[0.10] blur-[130px]"/>
          <div className="pointer-events-none absolute right-10 top-10 hidden h-[340px] w-[340px] border border-red-500/[0.12] md:block"/>
          <div className="pointer-events-none absolute right-24 top-24 hidden h-[240px] w-[240px] border border-white/[0.06] md:block"/>
          <div className="relative">
            <div className="mb-8 flex items-center gap-3 text-[10px] font-black tracking-[0.35em] text-[#ed1c2e]">
              <span className="h-px w-8 bg-[#ed1c2e]"/> THE NEXT LEVEL OF COMPETITIVE INTELLIGENCE
            </div>
            <h1 className="text-5xl font-black leading-[1.05] tracking-[-0.06em] md:text-8xl">
              READ THE<br/>
              <span className="text-[#ed1c2e]">GAME.</span> OWN THE<br className="hidden md:block"/> MOMENT.
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-neutral-500 md:text-base">
              단순한 전적을 넘어, 모든 교전과 움직임을 데이터로 분석하다.<br/>
              당신의 다음 승리를 위한 경쟁력 있는 플레이 인텔리전스.
            </p>
            <div className="mt-8 flex items-center gap-5 text-[9px] font-bold tracking-[0.2em] text-neutral-600">
              <span>01 / PLAYER DATA</span><span className="h-px w-8 bg-neutral-800"/><span>02 / PERFORMANCE</span><span className="h-px w-8 bg-neutral-800"/><span>03 / IMPROVEMENT</span>
            </div>
          </div>

          <div className="relative mt-16 max-w-4xl border border-white/[0.12] bg-[#111111] p-5 md:p-8">
            <div className="absolute left-0 top-0 h-1 w-24 bg-[#ed1c2e]"/>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <div className="text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]">PLAYER DATABASE / KR</div>
                <h2 className="mt-2 text-xl font-black tracking-tight md:text-2xl">플레이어 전적 검색</h2>
              </div>
              <div className="flex items-center gap-2 border border-white/10 px-3 py-2 text-[10px] font-bold tracking-widest text-neutral-400">
                <span className="h-1.5 w-1.5 bg-[#ed1c2e]"/> KOREA <ChevronDown size={13}/>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-3 border border-white/10 bg-[#080808] px-5 py-4 transition focus-within:border-[#ed1c2e]">
                <Search className="shrink-0 text-[#ed1c2e]" size={19}/>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && searchPlayer()}
                  placeholder="라이엇 ID 입력  (예: Player#KR1)"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-neutral-700"
                />
              </div>
              <button onClick={searchPlayer} className="flex items-center justify-center gap-3 bg-[#ed1c2e] px-8 py-4 text-xs font-black tracking-widest transition hover:bg-red-500">
                SEARCH PLAYER <ArrowUpRight size={16}/>
              </button>
            </div>
            <div className="mt-5 flex items-center justify-between text-[9px] tracking-wider text-neutral-600">
              <span>RIOT ID · NAME#TAG</span><span>KOREA SERVER · KR</span>
            </div>
          </div>

          {notice && (
            <div className="mt-4 flex max-w-4xl items-center justify-between border border-red-500/30 bg-red-500/[0.08] px-4 py-3 text-xs text-red-200">
              <span>{notice}</span>
              <button onClick={() => setNotice("")}><X size={15}/></button>
            </div>
          )}
          {searched && (
            <div className="mt-4 max-w-4xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-xs text-amber-200">
              검색 입력: {query} · 아래 통계는 실제 계정 데이터가 아닌 샘플입니다.
            </div>
          )}
        </section>

        <section id="dashboard" className="scroll-mt-28 pt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]">01 / OVERVIEW · SEASON 26</div>
              <h2 className="mt-3 text-3xl font-black tracking-tight">플레이어 대시보드</h2>
            </div>
            <span className="border border-white/10 px-3 py-2 text-[9px] font-bold tracking-widest text-neutral-500">DEMO PROFILE · SAMPLE DATA</span>
          </div>

          <div className="relative mb-5 grid gap-6 border border-white/[0.12] bg-[#111111] p-6 md:grid-cols-2 md:p-9">
            <div className="absolute left-0 top-0 h-full w-1 bg-[#ed1c2e]"/>
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center border border-red-500/30 bg-red-500/[0.08] text-[#ed1c2e]">
                <Trophy size={36}/>
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-[0.25em] text-neutral-600">CURRENT RANK · DEMO</div>
                <div className="mt-2 text-2xl font-black">다이아몬드 <span className="text-[#ed1c2e]">2</span></div>
                <div className="mt-3 h-1 w-48 bg-neutral-800"><div className="h-full w-[68%] bg-[#ed1c2e]"/></div>
                <div className="mt-2 text-[10px] text-neutral-600">RR 68 / 다음 랭크까지 32 RR</div>
              </div>
            </div>
            <div className="flex items-center gap-5 border-t border-white/10 pt-6 md:justify-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="flex h-14 w-14 items-center justify-center bg-[#ed1c2e] text-xl font-black italic">S</div>
              <div>
                <div className="font-black">siho#KR1</div>
                <div className="mt-1 text-xs text-neutral-600">샘플 플레이어 · 한국</div>
              </div>
              <Shield className="ml-auto text-neutral-600" size={22}/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="group relative border border-white/[0.10] bg-[#111111] p-5 transition hover:border-red-500/50">
                  <div className="absolute left-0 top-0 h-px w-0 bg-[#ed1c2e] transition-all duration-300 group-hover:w-full"/>
                  <div className="flex items-center justify-between text-[11px] text-neutral-500">
                    {stat.label}<Icon size={17} className="text-[#ed1c2e]"/>
                  </div>
                  <div className="mt-7 text-3xl font-black tracking-tight md:text-4xl">{stat.value}<span className="ml-1 text-xs font-bold text-neutral-600">{stat.unit}</span></div>
                  <div className="mt-4 flex items-center gap-1 text-[10px] font-bold text-[#ed1c2e]"><TrendingUp size={12}/>{stat.change}<span className="ml-1 font-normal text-neutral-700">샘플 비교값</span></div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="matches" className="mt-20 scroll-mt-28">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <div className="text-[9px] font-black tracking-[0.3em] text-[#ed1c2e]">02 / MATCH HISTORY</div>
              <h2 className="mt-3 text-3xl font-black">최근 경기</h2>
            </div>
            <span className="text-[10px] tracking-wider text-neutral-600">LAST 5 MATCHES · DEMO</span>
          </div>
          <div className="border border-white/[0.12] bg-[#111111]">
            <div className="hidden grid-cols-[1.5fr_0.7fr_1fr_0.5fr_0.5fr] border-b border-white/10 px-6 py-4 text-[9px] font-bold tracking-[0.2em] text-neutral-600 md:grid">
              <span>MAP / AGENT</span><span>RESULT</span><span>K / D / A</span><span>ACS</span><span>HS %</span>
            </div>
            {matches.map((match, i) => (
              <div key={i} className="group grid grid-cols-2 gap-3 border-b border-white/[0.07] px-4 py-5 last:border-0 transition hover:bg-white/[0.025] md:grid-cols-[1.5fr_0.7fr_1fr_0.5fr_0.5fr] md:items-center md:px-6">
                <div className="flex items-center gap-4">
                  <div className={`h-11 w-1 ${match.win ? "bg-[#ed1c2e]" : "bg-neutral-700"}`}/>
                  <div>
                    <div className="text-sm font-black">{match.map}</div>
                    <div className="mt-1 text-[10px] text-neutral-600">{match.agent} · {match.time}</div>
                  </div>
                </div>
                <div>
                  <div className={`text-xs font-black ${match.win ? "text-[#ed1c2e]" : "text-neutral-500"}`}>{match.result}</div>
                  <div className="mt-1 text-xs font-bold text-neutral-300">{match.score}</div>
                </div>
                <div className="hidden text-xs font-bold tracking-wider text-neutral-300 md:block">{match.kd}</div>
                <div className="text-right text-xs font-bold md:text-left">{match.acs}<div className="mt-1 text-[9px] text-neutral-700 md:hidden">ACS</div></div>
                <div className="hidden text-xs font-bold text-neutral-400 md:block">{match.hs}</div>
                <ChevronRight className="absolute hidden text-[#ed1c2e] md:group-hover:block" size={16}/>
              </div>
            ))}
          </div>
        </section>

        <section id="analysis" className="mt-20 grid gap-4 md:grid-cols-2">
          <div className="relative border border-white/[0.12] bg-[#111111] p-7">
            <div className="absolute right-0 top-0 h-20 w-20 bg-red-600/[0.07] blur-2xl"/>
            <div className="flex items-center gap-3 text-[#ed1c2e]"><Activity size={17}/><span className="text-[9px] font-black tracking-[0.25em]">PERFORMANCE</span></div>
            <h3 className="mt-5 text-2xl font-black">플레이 분석</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-500">승률, 교전 성적, 헤드샷 비율을 한눈에 확인할 수 있는 분석 공간입니다.</p>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] text-neutral-600"><span>실제 분석 데이터</span><span className="font-bold text-[#ed1c2e]">API 연동 대기 중</span></div>
          </div>
          <div className="relative border border-white/[0.12] bg-[#111111] p-7">
            <div className="absolute right-0 top-0 h-20 w-20 bg-red-600/[0.07] blur-2xl"/>
            <div className="flex items-center gap-3 text-[#ed1c2e]"><Gamepad2 size={17}/><span className="text-[9px] font-black tracking-[0.25em]">KOREA SERVER</span></div>
            <h3 className="mt-5 text-2xl font-black">한국 서버에 집중</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-500">시호.gg는 한국 플레이어를 위한 전적 검색과 경기 분석 경험을 목표로 합니다.</p>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] text-neutral-600"><span>REGION</span><span className="font-bold text-[#ed1c2e]">KOREA · KR</span></div>
          </div>
        </section>

        <footer className="mt-20 flex flex-col gap-4 border-t border-white/[0.10] pt-8 text-[9px] tracking-[0.15em] text-neutral-600 md:flex-row md:items-center md:justify-between">
          <div className="text-xl font-black tracking-tight text-white">시호<span className="text-[#ed1c2e]">.gg</span></div>
          <span>NOT JUST STATS. SMARTER PLAY.</span>
          <span>© 2026 SIHO.GG · UNOFFICIAL FAN PROJECT</span>
        </footer>
      </div>
    </main>
  );
}
