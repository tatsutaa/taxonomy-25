"use client";

import React from "react";
import { useLanguage } from "./language";

export default function Home() {
  const { t, s } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 font-sans flex flex-col justify-center items-center p-4">
      {/* Main welcome panel */}
      <main className="w-full max-w-xl min-w-0 bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/10 p-4 sm:p-8 text-center text-white">
        
        {/* Exhibition title and introduction */}
        <div className="mb-8 animate-fade-in">
          <h1 className="home-title mt-3 max-w-full break-words px-1 py-1 text-2xl leading-[1.35] sm:text-4xl sm:leading-[1.35] font-black tracking-normal bg-gradient-to-r from-amber-200 via-orange-300 to-amber-200 bg-clip-text text-transparent">
            {t("siteTitle")}
          </h1>
          <p className="mt-0.5 text-xs text-slate-300 font-medium">
            {t("homeIntro")}
          </p>
        </div>

        {/* Main navigation links */}
        <div className="flex flex-col gap-4">
          {/* Primary general-purpose links */}
          <section aria-labelledby="other-links">
            <h2 id="other-links" className="mb-2 text-xs font-black tracking-widest text-slate-300">
              {t("otherSection")}
            </h2>
            <div className="flex flex-col gap-3">
              <a
                href="/news"
                className="group relative flex items-center justify-between p-4 bg-gradient-to-r from-cyan-600/80 to-blue-600/80 hover:from-cyan-500 hover:to-blue-500 rounded-2xl border border-cyan-400/20 shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                <div className="text-left">
                  <span className="text-xl mr-2">📰</span>
                  <span className="font-extrabold text-sm sm:text-base tracking-wide">{t("newsLink")}</span>
                  <p className="text-[10px] text-cyan-200/90 font-medium mt-0.5">{t("newsLinkDescription")}</p>
                </div>
                <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-bold group-hover:bg-white/30 transition-colors">NEWS {s("arrowRight")}</span>
              </a>

              <a
                href="/academic"
                className="group relative flex items-center justify-between p-4 bg-gradient-to-r from-purple-600/80 to-pink-600/80 hover:from-purple-500 hover:to-pink-500 rounded-2xl border border-purple-400/20 shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                <div className="text-left">
                  <span className="text-xl mr-2">📚</span>
                  <span className="font-extrabold text-sm sm:text-base tracking-wide">{t("academicLink")}</span>
                  <p className="text-[10px] text-purple-200/90 font-medium mt-0.5">{t("academicLinkDescription")}</p>
                </div>
                <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-bold group-hover:bg-white/30 transition-colors">ACADEMIC {s("arrowRight")}</span>
              </a>
            </div>
          </section>

          {/* Cultural festival links */}
          <section aria-labelledby="festival-links" className="mt-1 border-t border-white/10 pt-4">
            <h2 id="festival-links" className="mb-2 text-xs font-black tracking-widest text-amber-300/70">
              {t("festivalSection")}
            </h2>
            <div className="flex flex-col gap-2.5">
              <a
                href="/tickets"
                className="group relative flex items-center justify-between p-3.5 bg-gradient-to-r from-blue-600/60 to-indigo-600/60 hover:from-blue-500/80 hover:to-indigo-500/80 rounded-xl border border-blue-400/15 transition-all duration-300 active:scale-95"
              >
                <div className="text-left">
                  <span className="text-lg mr-2">🍿</span>
                  <span className="font-bold text-sm tracking-wide">{t("ticketLink")}</span>
                  <p className="text-[10px] text-blue-200/80 font-medium mt-0.5">{t("ticketLinkDescription")}</p>
                </div>
                <span className="text-xs bg-white/10 px-2 py-1 rounded-full font-bold group-hover:bg-white/20 transition-colors">GO {s("arrowRight")}</span>
              </a>

              <a
                href="/shooting-game"
                className="group relative flex items-center justify-between p-3.5 bg-gradient-to-r from-emerald-600/60 to-teal-600/60 hover:from-emerald-500/80 hover:to-teal-500/80 rounded-xl border border-emerald-400/15 transition-all duration-300 active:scale-95"
              >
                <div className="text-left">
                  <span className="text-lg mr-2">🔫</span>
                  <span className="font-bold text-sm tracking-wide">{t("playLink")}</span>
                  <p className="text-[10px] text-emerald-200/80 font-medium mt-0.5">{t("playLinkDescription")}</p>
                </div>
                <span className="text-xs bg-white/10 px-2 py-1 rounded-full font-bold group-hover:bg-white/20 transition-colors">PLAY {s("arrowRight")}</span>
              </a>

              <a
                href="/realtime-ranking"
                className="group relative flex items-center justify-between p-3.5 bg-gradient-to-r from-amber-600/60 to-orange-600/60 hover:from-amber-500/80 hover:to-orange-500/80 rounded-xl border border-amber-400/15 transition-all duration-300 active:scale-95"
              >
                <div className="text-left">
                  <span className="text-lg mr-2">🎯</span>
                  <span className="font-bold text-sm tracking-wide">{t("rankingLink")}</span>
                  <p className="text-[10px] text-amber-200/80 font-medium mt-0.5">{t("rankingLinkDescription")}</p>
                </div>
                <span className="text-xs bg-white/10 px-2 py-1 rounded-full font-bold group-hover:bg-white/20 transition-colors">RANK {s("arrowRight")}</span>
              </a>

              <a
                href="/tickets/admin"
                className="group relative flex items-center justify-between p-3.5 rounded-xl border border-rose-300/20 bg-rose-950/40 transition-colors active:scale-95 hover:bg-rose-900/50"
              >
                <div className="text-left">
                  <span className="text-lg mr-2">⚙️</span>
                  <span className="font-bold text-sm text-rose-100 tracking-wide">{t("staffLink")}</span>
                  <p className="text-[10px] text-rose-200/70 font-medium mt-0.5">{t("staffDescription")}</p>
                </div>
                <span className="text-xs font-bold text-rose-200">{t("adminLink")}</span>
              </a>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
