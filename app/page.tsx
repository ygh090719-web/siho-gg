
"use client";

import { useState } from "react";
import {
  Search, Crosshair, Trophy, Swords, Target, Activity,
  ChevronRight, ChevronDown, Zap, Shield, Menu, X,
  TrendingUp, Clock3, Gamepad2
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
    <main className="min-h-screen bg-[#080d17] text-white">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#080d17]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 font-black text-[#07101c] text-xl">S</div>
            <div>
              <div className="text-xl font-black tracking-tight">시호<span className="text-cyan-400">.gg</span></div>
              <div className="text-[9px] font-bold tracking-[0.25em] text-slate-500">VALORANT INTELLIGENCE</div>
            </div>
          </a>
          <nav className="hidden items-center gap-9 text-sm font-semibold text-slate-400 md:flex">
            <a href="#dashboard" className="text-white transition hover:text-cyan-300">대시보드</a>
            <a href="#matches" className="transition hover:text-cyan-300">경기 기록</a>
            <a href="#analysis" className="transition hover:text-cyan-300">전적 분석</a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-[10px] font-bold tracking-wider text-emerald-300 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> SYSTEM ONLINE
            </span>
            <button className="rounded-lg border border-white/10 p-2 md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-white/10 bg-[#0b1422] px-6 py-4 md:hidden">
            <a href="#dashboard" onClick={() => setMobileMenu(false)} className="block py-3 text-sm">대시보드</a>
            <a href="#matches" onClick={() => setMobileMenu(false)} className="block py-3 text-sm">경기 기록</a>
            <a href="#analysis" onClick={() => setMobileMenu(false)} className="block py-3 text-sm">전적 분석</a>
          </div>
        )}
      </header>

      <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10">
        <section className="relative overflow-hidden pb-14 pt-16 md:pb-20 md:pt-24">
          <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-cyan-500/[0.08] blur-[100px]"/>
          <div className="pointer-events-none absolute right-32 top-20 h-48 w-48 rounded-full border border-cyan-300/[0.08]"/>
          <div className="relative max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-[10px] font-black tracking-[0.2em] text-cyan-300">
              <Zap size={13}/> PLAYER INTELLIGENCE PLATFORM
            </div>
            <h1 className="text-5xl font-black leading-[1.12] tracking-tight md:text-7xl">
              플레이를 읽고,<br/>
              <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">승리를 설계하다.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
              단순한 전적 확인을 넘어 당신의 플레이 패턴과 성장 가능성을 데이터로 분석합니다.
            </p>
          </div>

          <div className="relative mt-12 max-w-3xl rounded-2xl border border-white/10 bg-[#101b2b]/90 p-5 shadow-2xl shadow-black/30 md:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black tracking-[0.22em] text-cyan-300">PLAYER LOOKUP</div>
                <h2 className="mt-2 text-xl font-bold">플레이어 전적 검색</h2>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-bold text-slate-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400"/> KOREA <ChevronDown size={13}/>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#080f1c] px-4 py-4 transition focus-within:border-cyan-400/60">
                <Search className="shrink-0 text-cyan-300" size={19}/>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && searchPlayer()}
                  placeholder="라이엇 ID 입력  (예: Player#KR1)"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                />
              </div>
              <button onClick={searchPlayer} className="rounded-xl bg-cyan-400 px-7 py-4 text-sm font-black text-[#07101c] transition hover:bg-cyan-300">
                전적 검색 <span className="ml-2">↗</span>
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500">
              <span>닉네임과 태그를 함께 입력해 주세요.</span>
              <span className="hidden sm:block">KOREA SERVER · KR</span>
            </div>
          </div>

          {notice && (
            <div className="mt-4 flex max-w-3xl items-center justify-between rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-3 text-xs text-cyan-100">
              <span>{notice}</span>
              <button onClick={() => setNotice("")}><X size={15}/></button>
            </div>
          )}
          {searched && (
            <div className="mt-4 max-w-3xl rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs text-amber-200">
              검색 입력: {query} · 아래 통계는 실제 계정 데이터가 아닌 샘플입니다.
            </div>
          )}
        </section>

        <section id="dashboard" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="text-[10px] font-black tracking-[0.2em] text-cyan-300">OVERVIEW / SEASON 26</div>
              <h2 className="mt-2 text-2xl font-black">플레이어 대시보드</h2>
            </div>
            <span className="rounded-lg border border-white/10 px-3 py-2 text-[10px] font-bold text-slate-400">DEMO PROFILE · SAMPLE DATA</span>
          </div>

          <div className="mb-5 grid gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#14243a] to-[#101827] p-5 md:grid-cols-2 md:p-7">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
                <Trophy size={30}/>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-widest text-slate-500">CURRENT RANK · DEMO</div>
                <div className="mt-1 text-2xl font-black">다이아몬드 <span className="text-cyan-300">2</span></div>
                <div className="mt-2 h-1.5 w-48 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-cyan-400"/></div>
                <div className="mt-2 text-[10px] text-slate-500">RR 68 / 다음 랭크까지 32 RR</div>
              </div>
            </div>
            <div className="flex items-center gap-4 border-t border-white/10 pt-5 md:justify-end md:border-l md:border-t-0 md:pl-7 md:pt-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 text-lg font-black text-[#07101c]">S</div>
              <div>
                <div className="font-bold">siho#KR1</div>
                <div className="mt-1 text-xs text-slate-500">샘플 플레이어 · 한국</div>
              </div>
              <Shield className="ml-auto text-slate-500" size={20}/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-[#101a29] p-5 transition hover:border-cyan-400/30">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    {stat.label}<Icon size={17} className="text-cyan-300"/>
                  </div>
                  <div className="mt-5 text-3xl font-black tracking-tight">{stat.value}<span className="ml-1 text-sm font-bold text-slate-500">{stat.unit}</span></div>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-emerald-400"><TrendingUp size={13}/>{stat.change}<span className="ml-1 font-normal text-slate-600">샘플 비교값</span></div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="matches" className="mt-14 scroll-mt-24">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="text-[10px] font-black tracking-[0.2em] text-cyan-300">MATCH HISTORY</div>
              <h2 className="mt-2 text-2xl font-black">최근 경기</h2>
            </div>
            <span className="text-xs text-slate-500">최근 5경기 · 데모</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101a29]">
            {matches.map((match, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-4 py-4 last:border-0 md:gap-5 md:px-6">
                <div className={`h-12 w-1 rounded-full ${match.win ? "bg-emerald-400" : "bg-rose-400"}`}/>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-sm font-black text-cyan-200">{match.agent === "제트" ? "J" : match.agent === "레이나" ? "R" : "O"}</div>
                <div className="min-w-[90px] flex-1">
                  <div className="text-sm font-bold">{match.map} <span className="ml-1 text-xs font-normal text-slate-500">{match.agent}</span></div>
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><Clock3 size={11}/>{match.time}</div>
                </div>
                <div className="min-w-[58px] text-center">
                  <div className={`text-xs font-black ${match.win ? "text-emerald-400" : "text-rose-400"}`}>{match.result}</div>
                  <div className="mt-1 text-xs font-bold text-slate-300">{match.score}</div>
                </div>
                <div className="hidden min-w-[110px] text-center sm:block">
                  <div className="text-xs font-bold">{match.kd}</div>
                  <div className="mt-1 text-[9px] text-slate-600">K / D / A</div>
                </div>
                <div className="min-w-[45px] text-center">
                  <div className="text-sm font-bold">{match.acs}</div>
                  <div className="mt-1 text-[9px] text-slate-600">ACS</div>
                </div>
                <div className="hidden min-w-[40px] text-center md:block">
                  <div className="text-sm font-bold">{match.hs}</div>
                  <div className="mt-1 text-[9px] text-slate-600">HS</div>
                </div>
                <ChevronRight size={17} className="text-slate-600"/>
              </div>
            ))}
          </div>
        </section>

        <section id="analysis" className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101a29] p-6">
            <div className="flex items-center gap-2 text-cyan-300"><Activity size={17}/><span className="text-[10px] font-black tracking-widest">PERFORMANCE</span></div>
            <h3 className="mt-3 text-xl font-black">플레이 분석</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">승률, 교전 성적, 헤드샷 비율을 한눈에 확인할 수 있는 분석 공간입니다.</p>
            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-slate-500"><span>실제 분석 데이터</span><span className="text-amber-300">API 연동 대기 중</span></div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#101a29] p-6">
            <div className="flex items-center gap-2 text-cyan-300"><Gamepad2 size={17}/><span className="text-[10px] font-black tracking-widest">KOREA SERVER</span></div>
            <h3 className="mt-3 text-xl font-black">한국 서버에 집중</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">시호.gg는 한국 플레이어를 위한 전적 검색과 경기 분석 경험을 목표로 합니다.</p>
            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-slate-500"><span>지역 설정</span><span className="font-bold text-cyan-300">KOREA · KR</span></div>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-3 border-t border-white/[0.08] pt-7 text-[10px] text-slate-600 md:flex-row md:items-center md:justify-between">
          <div className="text-lg font-black text-white">시호<span className="text-cyan-400">.gg</span></div>
          <span>NOT JUST STATS. SMARTER PLAY.</span>
          <span>© 2026 SIHO.GG · UNOFFICIAL FAN PROJECT</span>
        </footer>
      </div>
    </main>
  );
}
