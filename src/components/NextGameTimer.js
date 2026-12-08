import React, { useState, useEffect } from "react";
import { getDateTimeInUTC, getTimeDifference } from "../utils/constants";

const formatUnit = (val) => (typeof val === "number" ? String(val).padStart(2, "0") : val);

const NextGameTimer = () => {
  const [diff, setDiff] = useState({ days: "--", hours: "--", minutes: "--", seconds: "--" });

  useEffect(() => {
    const updateTimer = () => {
      const nextGameDate = getNextGameDate();
      const nextDiff = getTimeDifference(nextGameDate, getDateTimeInUTC(new Date()));
      if (nextDiff.hours === 0 && nextDiff.minutes === 0 && nextDiff.seconds === 0) {
        window.location.reload();
      }
      setDiff(nextDiff);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  function getNextGameDate() {
    let today = new Date();
    let todayInUTC = new Date(`${today.toISOString().split("T")[0]}T18:30:00.000Z`);
    const todayDiff = getTimeDifference(todayInUTC, getDateTimeInUTC(new Date()));
    if (todayDiff.hours < 0) {
      today.setDate(today.getDate() + 1);
      return new Date(`${today.toISOString().split("T")[0]}T18:30:00.000Z`);
    }
    return todayInUTC;
  }

  return (
    <div className="text-center text-stone-900 dark:text-[#faf5eb]">
      <p className="text-[11px] uppercase tracking-wider font-semibold text-amber-700/80 dark:text-amber-300/70 mb-2">
        Next Show In
      </p>
      <div className="inline-flex items-center gap-1.5 sm:gap-2 tabular-nums">
        <div className="min-w-[54px] px-2.5 py-1.5 rounded-xl bg-amber-950/[0.05] dark:bg-white/[0.05] border border-amber-900/10 dark:border-amber-400/15">
          <div className="text-lg sm:text-xl font-display font-bold leading-tight">
            {formatUnit(diff.hours)}
          </div>
          <div className="text-[10px] uppercase text-stone-500 dark:text-stone-400">hrs</div>
        </div>
        <span className="text-amber-500 font-bold">:</span>
        <div className="min-w-[54px] px-2.5 py-1.5 rounded-xl bg-amber-950/[0.05] dark:bg-white/[0.05] border border-amber-900/10 dark:border-amber-400/15">
          <div className="text-lg sm:text-xl font-display font-bold leading-tight">
            {formatUnit(diff.minutes)}
          </div>
          <div className="text-[10px] uppercase text-stone-500 dark:text-stone-400">mins</div>
        </div>
        <span className="text-amber-500 font-bold">:</span>
        <div className="min-w-[54px] px-2.5 py-1.5 rounded-xl bg-amber-950/[0.05] dark:bg-white/[0.05] border border-amber-900/10 dark:border-amber-400/15">
          <div className="text-lg sm:text-xl font-display font-bold leading-tight">
            {formatUnit(diff.seconds)}
          </div>
          <div className="text-[10px] uppercase text-stone-500 dark:text-stone-400">secs</div>
        </div>
      </div>
    </div>
  );
};

NextGameTimer.propTypes = {};

export default NextGameTimer;
