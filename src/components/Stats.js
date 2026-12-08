import Modal from "react-modal";
import React from "react";
import PropTypes from "prop-types";
import { MAX_ATTEMPTS } from "../utils/constants";
import { CloseIcon } from "./Icons";

const Stats = ({ openStatsModal, setOpenStatsModal, statsObj = {}, guessData = {} }) => {
  const { gamesPlayed = 0, gamesWon = 0, currentStreak = 0, maxStreak = 0 } = statsObj || {};
  const sum = Object.keys(guessData).reduce((acc, val) => acc + (guessData[val] || 0), 0);

  const getGraphWidth = (index) => {
    const val = guessData[index + 1] || 0;
    const percent = val !== 0 && sum > 0 ? (val / sum) * 100 : 0;
    return Math.round(percent);
  };

  const guessBars = Array.from({ length: MAX_ATTEMPTS }, (_, ind) => getGraphWidth(ind));
  const winRate = gamesPlayed > 0 ? ((gamesWon / gamesPlayed) * 100).toFixed(2) : 0;
  const displayCurrentStreak = currentStreak
    ? currentStreak
    : gamesPlayed === gamesWon && gamesWon === 1
    ? 1
    : 0;
  const displayMaxStreak = maxStreak
    ? maxStreak
    : gamesPlayed === gamesWon && gamesWon === 1
    ? 1
    : 0;

  return (
    <Modal
      isOpen={openStatsModal}
      onRequestClose={() => setOpenStatsModal(false)}
      ariaHideApp={false}
      closeTimeoutMS={180}
      className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-3xl border border-amber-900/15 dark:border-amber-400/20 bg-[#fffdf8]/95 dark:bg-[#161013]/95 backdrop-blur-2xl text-stone-900 dark:text-[#faf5eb] p-5 sm:p-6 shadow-2xl outline-none">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            Box Office Stats
          </h4>
          <p className="text-xs text-stone-500 dark:text-amber-200/60">
            Your Tollywood movie streak
          </p>
        </div>
        <button
          type="button"
          aria-label="Close stats"
          onClick={() => setOpenStatsModal(false)}
          className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition-colors">
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-3">
        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3 text-center">
          <div className="font-display text-2xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
            {gamesPlayed}
          </div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mt-0.5">
            Played
          </div>
        </div>
        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-center">
          <div className="font-display text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {gamesWon}
          </div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mt-0.5">
            Won
          </div>
        </div>
        <div className="rounded-2xl bg-sky-500/10 border border-sky-500/20 p-3 text-center">
          <div className="font-display text-2xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
            {winRate}
          </div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mt-0.5">
            Win %
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-6">
        <div className="rounded-2xl bg-zinc-100/80 dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 p-3 flex flex-col items-center justify-center">
          <span className="font-display text-xl font-bold tabular-nums">
            {displayCurrentStreak} 🔥
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Current Streak</span>
        </div>
        <div className="rounded-2xl bg-zinc-100/80 dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 p-3 flex flex-col items-center justify-center">
          <span className="font-display text-xl font-bold tabular-nums">{displayMaxStreak} 💪</span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Max Streak</span>
        </div>
      </div>

      <h4 className="font-display text-base font-semibold mb-3">Guess distribution</h4>
      <div className="space-y-2.5">
        {Array.from({ length: MAX_ATTEMPTS }, (_, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="w-4 text-xs font-bold tabular-nums text-zinc-500 dark:text-zinc-400 text-right">
              {index + 1}
            </span>
            <div className="flex-1 h-7 rounded-lg bg-amber-950/[0.06] dark:bg-white/5 overflow-hidden flex items-center p-1">
              <div
                className={`h-full rounded-md bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all ${
                  guessData[index + 1] ? "animate-progress" : ""
                }`}
                style={{
                  width: `${guessBars[index]}%`,
                  minWidth: guessData[index + 1] ? "8px" : "0px"
                }}
              />
            </div>
            <span className="w-11 text-right text-xs font-medium tabular-nums text-zinc-600 dark:text-zinc-300">
              {guessBars[index]}%
            </span>
          </div>
        ))}
      </div>
    </Modal>
  );
};

Stats.propTypes = {
  openStatsModal: PropTypes.bool,
  setOpenStatsModal: PropTypes.func,
  statsObj: PropTypes.object,
  guessData: PropTypes.object,
  shareText: PropTypes.string,
  setShareText: PropTypes.func,
  currentIndex: PropTypes.number,
  gameStatus: PropTypes.string,
  dayCount: PropTypes.number,
  isTimeTravelled: PropTypes.bool
};

export default Stats;
