import AsyncSelect from "react-select/async";
import React, { useMemo } from "react";
import { GAME_STATUS, MAX_ATTEMPTS, isGameDone } from "../utils/constants";
import PropTypes from "prop-types";
import ShareResults from "./ShareResults";
import Results from "./Results";
import Fuse from "fuse.js";
import Confetti from "react-dom-confetti";

const config = {
  angle: "180",
  spread: 300,
  startVelocity: "30",
  elementCount: 70,
  dragFriction: 0.12,
  duration: "2000",
  stagger: "2",
  width: "10px",
  height: "10px",
  perspective: "900px",
  colors: ["#f59e0b", "#10b981", "#38bdf8", "#f43f5e", "#a855f7"]
};

const fuzzyOptions = {
  isCaseSensitive: false
};

const Game = ({
  currentIndex,
  setCurrentIndex,
  setCurrentIndexFromButton,
  currentGuesses,
  setCurrentGuesses,
  gameStatus,
  setGameStatus,
  setStats,
  gameStats,
  movie,
  guessDistribution,
  setGuessDistribution,
  day,
  setOpenStatsModal,
  contributor,
  timeTravelled,
  contributorTwitterId,
  shareText,
  setShareText,
  lastPlayedGame,
  setLastPlayedGame,
  moviesList
}) => {
  const [inputValue, setValue] = React.useState("");
  const [selectedValue, setSelectedValue] = React.useState(null);
  const [isShowConfetti, setIsShowConfetti] = React.useState(null);
  const [isDark, setIsDark] = React.useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark") ||
        localStorage.getItem("theme") === "dark"
      : true
  );

  React.useEffect(() => {
    if (typeof MutationObserver === "undefined" || typeof document === "undefined") return;
    const syncTheme = () => {
      setIsDark(
        document.documentElement.classList.contains("dark") ||
          localStorage.getItem("theme") === "dark"
      );
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const gameFinished = useMemo(() => isGameDone(gameStatus), [gameStatus]);
  const statsModalTimeOut = 2000;

  const handleInputChange = (value) => {
    setValue(value);
  };

  const fuse = useMemo(() => new Fuse(moviesList || [], fuzzyOptions), [moviesList]);

  const setAttemptsInLocalStorage = (attempts) => {
    if (!guessDistribution || typeof setGuessDistribution !== "function") return;
    let currentGuessDistribution = JSON.parse(guessDistribution);
    currentGuessDistribution[attempts.toString()]++;
    setGuessDistribution(JSON.stringify(currentGuessDistribution));
  };

  const appendGuess = (guessTitle) => {
    setCurrentGuesses(currentGuesses !== "" ? currentGuesses + "," + guessTitle : guessTitle);
  };

  const openStatsModalAfterDelay = () => {
    if (!timeTravelled && typeof setOpenStatsModal === "function") {
      setTimeout(() => setOpenStatsModal(true), statsModalTimeOut);
    }
  };

  const recordDailyStats = (won) => {
    if (timeTravelled) return;
    if (won) {
      setAttemptsInLocalStorage(currentIndex);
    }
    if (typeof setStats === "function" && gameStats) {
      const currentStreak = gameStats.currentStreak ?? 0;
      const maxStreak = gameStats.maxStreak ?? 0;
      setStats(
        JSON.stringify({
          gamesPlayed: (gameStats.gamesPlayed ?? 0) + 1,
          gamesWon: (gameStats.gamesWon ?? 0) + (won ? 1 : 0),
          currentStreak: won ? (lastPlayedGame === day - 1 ? currentStreak + 1 : 1) : 0,
          maxStreak: won ? Math.max(maxStreak, currentStreak + 1) : maxStreak
        })
      );
    }
    if (typeof setLastPlayedGame === "function") {
      setLastPlayedGame(day);
    }
  };

  const submit = (value) => {
    const guessTitle = value?.title ?? selectedValue?.title;
    if (!guessTitle) return;

    if (guessTitle.trim().toLowerCase() === movie.trim().toLowerCase()) {
      setIsShowConfetti(true);
      window.gtag?.("event", "GameWon", { event_category: "game-stats" });
      openStatsModalAfterDelay();
      setGameStatus(GAME_STATUS.COMPLETED);
      recordDailyStats(true);
    } else if (currentIndex === MAX_ATTEMPTS) {
      window.gtag?.("event", "GameFailed", { event_category: "game-stats" });
      setGameStatus(GAME_STATUS.FAILED);
      openStatsModalAfterDelay();
      appendGuess(guessTitle);
      recordDailyStats(false);
    } else {
      setCurrentIndex(currentIndex + 1);
      setCurrentIndexFromButton(currentIndex + 1);
      appendGuess(guessTitle);
    }
    setSelectedValue(null);
  };

  const fetchData = async (input) => {
    const vals = fuse.search(input, { limit: 6 });
    return vals.map((val) => ({ title: val.item }));
  };

  const selectStyles = useMemo(
    () => ({
      control: (provided, state) => ({
        ...provided,
        minHeight: "48px",
        borderRadius: "14px",
        fontSize: "16px",
        borderWidth: "1px",
        borderColor: state.isFocused
          ? "#f59e0b"
          : isDark
          ? "rgba(251, 191, 36, 0.18)"
          : "rgba(120, 53, 15, 0.16)",
        backgroundColor: isDark ? "rgba(18, 11, 13, 0.9)" : "rgba(255, 253, 248, 0.96)",
        boxShadow: state.isFocused ? "0 0 0 3px rgba(245, 158, 11, 0.2)" : "none",
        "&:hover": {
          borderColor: state.isFocused
            ? "#f59e0b"
            : isDark
            ? "rgba(251, 191, 36, 0.32)"
            : "rgba(120, 53, 15, 0.28)"
        }
      }),
      valueContainer: (provided) => ({
        ...provided,
        padding: "2px 12px"
      }),
      placeholder: (provided) => ({
        ...provided,
        color: isDark ? "#71717a" : "#a1a1aa",
        fontSize: "16px"
      }),
      input: (provided) => ({
        ...provided,
        color: isDark ? "#fafafa" : "#18181b",
        fontSize: "16px"
      }),
      singleValue: (provided) => ({
        ...provided,
        color: isDark ? "#fafafa" : "#18181b",
        fontSize: "16px",
        fontWeight: 500
      }),
      menuPortal: (provided) => ({
        ...provided,
        zIndex: 40
      }),
      menu: (provided) => {
        if (!inputValue.length) {
          return {
            ...provided,
            visibility: "hidden"
          };
        }
        return {
          ...provided,
          borderRadius: "14px",
          overflow: "hidden",
          border: isDark
            ? "1px solid rgba(251, 191, 36, 0.18)"
            : "1px solid rgba(120, 53, 15, 0.15)",
          backgroundColor: isDark ? "#161013" : "#fffdf8",
          boxShadow: "0 16px 32px -8px rgba(0, 0, 0, 0.4)"
        };
      },
      menuList: (provided) => ({
        ...provided,
        padding: "4px"
      }),
      option: (provided, state) => ({
        ...provided,
        borderRadius: "10px",
        padding: "10px 12px",
        fontSize: "15px",
        cursor: "pointer",
        backgroundColor: state.isFocused
          ? isDark
            ? "rgba(245, 158, 11, 0.18)"
            : "rgba(245, 158, 11, 0.12)"
          : "transparent",
        color: isDark ? "#f4f4f5" : "#18181b"
      }),
      indicatorSeparator: () => ({ display: "none" }),
      dropdownIndicator: (provided) => ({
        ...provided,
        color: isDark ? "#71717a" : "#a1a1aa"
      })
    }),
    [inputValue.length, isDark]
  );

  return (
    <div className="w-full relative">
      {!gameFinished && (
        <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 mt-4">
          <div className="rounded-2xl border border-amber-900/10 dark:border-amber-400/15 bg-[#fffdf8]/85 dark:bg-[#161013]/80 backdrop-blur-xl p-3 sm:p-4 shadow-lg shadow-amber-950/5 dark:shadow-black/40">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
              <div className="flex-1 min-w-0">
                <AsyncSelect
                  placeholder="Search a Tollywood movie..."
                  cacheOptions
                  defaultValue={false}
                  menuPortalTarget={typeof document !== "undefined" ? document.body : null}
                  styles={selectStyles}
                  value={selectedValue}
                  getOptionLabel={(e) => e.title}
                  getOptionValue={(e) => e.title}
                  loadOptions={fetchData}
                  onInputChange={handleInputChange}
                  onChange={(value) => {
                    setSelectedValue(value);
                  }}
                />
              </div>

              <div className="grid grid-cols-2 md:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => submit({ title: "Skipped" })}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-semibold text-sm transition-all active:scale-95">
                  Skip
                </button>
                <button
                  type="button"
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-zinc-950 font-semibold text-sm capitalize shadow-md shadow-amber-500/25 transition-all active:scale-95"
                  onClick={() => submit()}>
                  submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Results
        currentGuesses={currentGuesses}
        gameStatus={gameStatus}
        currentIndex={currentIndex}
        movie={movie}
        contributor={contributor}
        contributorTwitterId={contributorTwitterId}
        gameFinished={gameFinished}
      />

      <div
        className="pointer-events-none fixed inset-x-0 top-1/2 flex justify-center z-40"
        aria-hidden="true">
        <Confetti active={isShowConfetti} config={config} />
      </div>

      {gameFinished && (
        <ShareResults
          gameStatus={gameStatus}
          shareText={shareText}
          setShareText={setShareText}
          currentIndex={currentIndex}
          dayCount={day}
          isTimeTravelled={timeTravelled}
        />
      )}
    </div>
  );
};

Game.propTypes = {
  currentIndex: PropTypes.number,
  setCurrentIndex: PropTypes.func,
  currentGuesses: PropTypes.string,
  setCurrentGuesses: PropTypes.func,
  gameStatus: PropTypes.string,
  setGameStatus: PropTypes.func,
  setStats: PropTypes.func,
  day: PropTypes.number,
  gameStats: PropTypes.object,
  setCurrentIndexFromButton: PropTypes.func,
  movie: PropTypes.string,
  guessDistribution: PropTypes.string,
  setGuessDistribution: PropTypes.func,
  setOpenStatsModal: PropTypes.func,
  contributor: PropTypes.string,
  timeTravelled: PropTypes.bool,
  contributorTwitterId: PropTypes.string,
  shareText: PropTypes.string,
  setShareText: PropTypes.func,
  lastPlayedGame: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  setLastPlayedGame: PropTypes.func,
  moviesList: PropTypes.array
};

export default Game;
