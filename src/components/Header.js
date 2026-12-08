import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { FilmIcon, HelpIcon, MoonIcon, StatsIcon, SunIcon, TimeTravelIcon } from "./Icons";
import { getDayCount } from "../utils/constants";

const Header = ({
  mode,
  dayCount,
  currentStreak = 0,
  onOpenStats,
  onOpenRules,
  theme,
  onToggleTheme
}) => {
  const navigate = useNavigate();
  const todayNumber = dayCount ?? getDayCount();
  const isDaily = mode === "daily";

  return (
    <header className="w-full max-w-2xl mx-auto px-3 sm:px-4 pt-3.5 sm:pt-5 pb-3">
      {/* Unified Top App Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate("/", { replace: true })}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 text-left group">
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 text-zinc-950 flex items-center justify-center shrink-0 shadow-md shadow-amber-500/25 ring-1 ring-amber-300/40 group-active:scale-95 transition-transform">
            <FilmIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-[15px] sm:text-xl font-bold tracking-tight text-stone-900 dark:text-[#faf5eb] leading-tight">
              Pattukunte Pattucheera
            </h1>
          </div>
        </button>

        {/* Utility Icon Dock */}
        <div className="flex items-center gap-0.5 sm:gap-1 p-1 rounded-2xl bg-[#fffdf8]/90 dark:bg-[#161013]/85 backdrop-blur-md border border-amber-900/10 dark:border-amber-400/15 shadow-sm shrink-0">
          {onOpenRules && (
            <button
              type="button"
              onClick={onOpenRules}
              aria-label="How to play"
              title="How to play"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300 flex items-center justify-center transition-colors active:scale-95">
              <HelpIcon className="w-[18px] h-[18px]" />
            </button>
          )}

          {onOpenStats && (
            <button
              type="button"
              onClick={onOpenStats}
              aria-label="Statistics"
              title="Statistics"
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300 flex items-center justify-center transition-colors active:scale-95">
              <StatsIcon className="w-[18px] h-[18px]" />
              {currentStreak > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-bold tabular-nums flex items-center justify-center shadow">
                  {currentStreak}
                </span>
              )}
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300 flex items-center justify-center transition-colors active:scale-95">
              {theme === "dark" ? (
                <SunIcon className="w-[18px] h-[18px] text-amber-400" />
              ) : (
                <MoonIcon className="w-[18px] h-[18px]" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Segmented Mode Switcher */}
      <nav aria-label="Game mode" className="mt-3.5 max-w-xs mx-auto">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-amber-950/[0.06] dark:bg-white/[0.05] border border-amber-900/10 dark:border-amber-400/15">
          <button
            type="button"
            aria-current={isDaily ? "page" : undefined}
            onClick={() => navigate("/", { replace: true })}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
              isDaily
                ? "bg-[#fffdf8] dark:bg-[#1f1417] text-stone-900 dark:text-amber-200 shadow-sm ring-1 ring-amber-500/20"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-amber-100"
            }`}>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isDaily ? "bg-rose-500" : "bg-stone-400 dark:bg-stone-600"
              }`}
            />
            <span className="tabular-nums">Today #{todayNumber}</span>
          </button>

          <button
            type="button"
            aria-current={!isDaily ? "page" : undefined}
            onClick={() => navigate("/timetravel", { replace: true })}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
              !isDaily
                ? "bg-[#fffdf8] dark:bg-[#1f1417] text-stone-900 dark:text-amber-200 shadow-sm ring-1 ring-amber-500/20"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-amber-100"
            }`}>
            <TimeTravelIcon className={`w-3.5 h-3.5 ${!isDaily ? "text-amber-500" : ""}`} />
            <span>Time Travel</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

Header.propTypes = {
  mode: PropTypes.oneOf(["daily", "timetravel"]).isRequired,
  dayCount: PropTypes.number,
  currentStreak: PropTypes.number,
  onOpenStats: PropTypes.func,
  onOpenRules: PropTypes.func,
  theme: PropTypes.string,
  onToggleTheme: PropTypes.func
};

export default Header;
