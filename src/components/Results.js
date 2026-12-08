import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { GAME_STATUS, MAX_ATTEMPTS } from "../utils/constants";
import { CheckCircleIcon, XCircleIcon } from "./Icons";

const Results = ({
  currentGuesses,
  gameStatus,
  currentIndex,
  movie,
  contributor,
  contributorTwitterId,
  gameFinished
}) => {
  const allGuesses = currentGuesses !== "" ? currentGuesses.split(",") : [];
  const gameSuccess = useMemo(() => gameStatus === GAME_STATUS.COMPLETED, [gameStatus]);
  const gameFailed = useMemo(() => gameStatus === GAME_STATUS.FAILED, [gameStatus]);
  const gameRunning = useMemo(() => gameStatus === GAME_STATUS.RUNNING, [gameStatus]);

  const cleanTwitterId = (id) => {
    return (id || "").replaceAll("@", "");
  };

  const getTwitterProfile = (twitterId) => {
    const handle = cleanTwitterId(twitterId);
    return (
      <a
        className="text-sky-600 dark:text-sky-400 hover:underline font-medium"
        onClick={() => window.gtag?.("event", "checking-contributor", { event_category: "misc" })}
        href={"https://twitter.com/" + handle}
        target="_blank"
        rel="noreferrer">
        @{handle}
      </a>
    );
  };

  const remaining = MAX_ATTEMPTS + 1 - currentIndex;

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 mt-4 text-center text-zinc-900 dark:text-zinc-100">
      {gameRunning && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-200/70 dark:bg-white/5 border border-zinc-300/70 dark:border-white/10 text-xs sm:text-sm mb-3">
          <span
            className={`w-2 h-2 rounded-full ${
              remaining >= 4
                ? "bg-emerald-500"
                : remaining === 3
                ? "bg-amber-500"
                : "bg-rose-500 animate-pulse"
            }`}
          />
          <span>
            <strong className="tabular-nums font-semibold">{remaining}</strong>{" "}
            {remaining === 1 ? "guess" : "guesses"} remaining out of{" "}
            <strong className="tabular-nums font-semibold">{MAX_ATTEMPTS}</strong>
          </span>
        </div>
      )}

      {gameSuccess && (
        <div className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 animate-fade-in-up">
          <p className="text-xs uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
            Super Hit! Blockbuster
          </p>
          <p className="text-base sm:text-lg font-medium">
            The movie was{" "}
            <span className="font-display font-bold text-emerald-600 dark:text-emerald-400">
              {movie}
            </span>
          </p>
        </div>
      )}

      {gameFailed && (
        <div className="mb-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 animate-fade-in-up">
          <p className="text-xs uppercase tracking-wider font-semibold text-rose-600 dark:text-rose-400 mb-1">
            Better luck next show
          </p>
          <p className="text-base sm:text-lg font-medium">
            The answer was{" "}
            <span className="font-display font-bold text-emerald-600 dark:text-emerald-400">
              {movie}
            </span>
          </p>
        </div>
      )}

      {(currentIndex > 1 || gameSuccess || gameFailed) && (
        <div
          className="flex items-center justify-center gap-2 mb-4"
          id="share"
          aria-label="Attempt summary">
          {Array.from({ length: Math.max(0, currentIndex - 1) }, (_, idx) => (
            <span
              key={`miss-${idx}`}
              className="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-500 flex items-center justify-center animate-pop">
              <XCircleIcon className="w-4 h-4" />
            </span>
          ))}
          {gameSuccess && (
            <span className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-500 flex items-center justify-center animate-pop">
              <CheckCircleIcon className="w-4 h-4" />
            </span>
          )}
          {gameFailed && (
            <span className="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-500 flex items-center justify-center animate-pop">
              <XCircleIcon className="w-4 h-4" />
            </span>
          )}
        </div>
      )}

      {allGuesses.length > 0 && (
        <div className="space-y-2 max-w-md mx-auto">
          {allGuesses.map((allGuess, index) => (
            <div
              key={`${allGuess}-${index}`}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#fffdf8]/90 dark:bg-[#161013]/85 border border-rose-500/25 dark:border-rose-500/30 text-left shadow-sm animate-fade-in-up">
              <span className="shrink-0 w-6 h-6 rounded-full bg-rose-500/15 text-rose-500 flex items-center justify-center text-xs font-bold tabular-nums">
                {index + 1}
              </span>
              <span
                className={`text-sm font-medium truncate ${
                  allGuess === "Skipped"
                    ? "italic text-stone-500 dark:text-stone-400"
                    : "text-stone-800 dark:text-amber-50"
                }`}>
                {allGuess}
              </span>
              <XCircleIcon className="w-4 h-4 text-rose-500 ml-auto shrink-0" />
            </div>
          ))}
        </div>
      )}

      {gameSuccess && (
        <div className="max-w-md mx-auto mt-2 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-left animate-pop">
          <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs font-bold tabular-nums">
            {currentIndex}
          </span>
          <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 truncate">
            {movie}
          </span>
          <CheckCircleIcon className="w-4 h-4 text-emerald-500 ml-auto shrink-0" />
        </div>
      )}

      {(contributor || contributorTwitterId) && gameFinished && (
        <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-200/70 dark:bg-white/5 border border-zinc-300/60 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-400">
          <span>Contributed by</span>
          {!contributorTwitterId ? (
            <span className="font-medium text-zinc-800 dark:text-zinc-200">@{contributor}</span>
          ) : (
            getTwitterProfile(contributorTwitterId)
          )}
        </div>
      )}
    </div>
  );
};

Results.propTypes = {
  currentGuesses: PropTypes.string,
  gameStatus: PropTypes.string,
  currentIndex: PropTypes.number,
  movie: PropTypes.string,
  contributor: PropTypes.string,
  contributorTwitterId: PropTypes.string,
  gameFinished: PropTypes.bool
};

export default Results;
