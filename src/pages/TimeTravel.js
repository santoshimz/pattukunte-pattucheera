import React from "react";
import {
  getTimeDifference,
  getDateTimeInUTC,
  getDayCount,
  GAME_STATUS,
  isProduction
} from "../utils/constants";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Game from "../components/Game";
import ImagesContainer from "../components/ImagesContainer";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PropTypes from "prop-types";
import { InfoIcon } from "../components/Icons";

const TimeTravel = ({ moviesList, theme, onToggleTheme, onOpenRules }) => {
  const [currentIndexFromStorage, setCurrentIndexFromStorage] = useLocalStorage(
    "timeTravel-currentIndex",
    1
  );
  const [buttonLogic, setButtonLogic] = React.useState(false);
  const [currentIndexFromButton, setCurrentIndexFromButton] =
    React.useState(currentIndexFromStorage);
  const [currentGuesses, setCurrentGuesses] = useLocalStorage("timeTravel-currentGuesses", "");
  const [gameStatus, setGameStatus] = useLocalStorage("timeTravel-gameStatus", GAME_STATUS.RUNNING);
  const [day, setDay] = useLocalStorage("timeTravel-day", 1);
  const [movie, setMovie] = React.useState("");
  const [contributor, setContributor] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [shareText, setShareText] = React.useState("SHARE");

  const [timeTravelDate, setTimeTravelDate] = React.useState(getDayCount(new Date()) - 1);
  // eslint-disable-next-line no-unused-vars
  const [showLoader, setShowLoader] = React.useState(true);
  const [contributorTwitterId, setContributorTwitterId] = React.useState("");
  const yesterday = new Date(new Date().setDate(new Date().getDate() - 1))
    .toISOString()
    .split("T")[0];
  const [selectedDate, setSelectedDate] = React.useState(yesterday);

  React.useEffect(() => {
    const dayCount = timeTravelDate >= 0 ? timeTravelDate : getDayCount() - 1;
    if (showLoader) {
      setLoading(true);
    }
    fetch(
      `${(process.env.REACT_APP_CDN_URL || "").trim()}${
        isProduction() ? "/" + dayCount : ""
      }/meta-data.json`
    )
      .then((response) => response.json())
      .then((json) => {
        setMovie(json.movie);
        setContributor(json.contributor);
        setContributorTwitterId(json.twitterId);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

    if (day !== dayCount) {
      setGameStatus(GAME_STATUS.RUNNING);
      setDay(dayCount);
      setCurrentGuesses("");
      setCurrentIndexFromStorage(1);
      setCurrentIndexFromButton(1);
    }
  }, [timeTravelDate, setCurrentGuesses, setCurrentIndexFromStorage, setDay, setGameStatus]);

  const handleChangeFromDate = (event) => {
    window.gtag?.("event", "time-travelled", { event_category: "game-stats" });
    const nextDate = event.target.value;
    let diff = getTimeDifference(
      getDateTimeInUTC(new Date(nextDate)),
      new Date("2022-05-22T18:30:00.000Z")
    );
    if (!nextDate || diff.days > getDayCount() - 1) {
      setTimeTravelDate(getDayCount(new Date()) - 1);
      setSelectedDate(yesterday);
      return;
    }
    setSelectedDate(nextDate);
    setTimeTravelDate(diff.days);
  };

  const isTimeTravelled = (dayVal) => {
    return dayVal !== null && dayVal !== undefined && dayVal >= 0;
  };

  return (
    <div className="min-h-screen flex flex-col text-stone-900 dark:text-[#faf5eb]">
      <Header
        mode="timetravel"
        onOpenRules={onOpenRules}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 mb-3">
        <div className="rounded-2xl border border-amber-900/10 dark:border-amber-400/15 bg-[#fffdf8]/85 dark:bg-[#161013]/85 backdrop-blur-xl p-3 sm:p-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <label
              htmlFor="time-travel-date"
              className="text-xs font-semibold text-stone-600 dark:text-stone-300">
              Select a past show date
            </label>
            {timeTravelDate >= 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-semibold tabular-nums">
                Day #{timeTravelDate}
              </span>
            )}
          </div>

          <input
            id="time-travel-date"
            className="w-full sm:w-auto min-w-[180px] min-h-[44px] rounded-xl border border-amber-900/15 dark:border-amber-400/20 bg-white dark:bg-[#0c080a] text-stone-900 dark:text-[#faf5eb] px-3 py-1.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500"
            placeholder="mm/dd/yyyy"
            min="2022-05-23"
            value={selectedDate}
            max={yesterday}
            onChange={handleChangeFromDate}
            type="date"
          />
        </div>
      </div>

      <main className="flex-1 w-full">
        {showLoader && loading && (
          <div className="w-full max-w-2xl mx-auto px-3 sm:px-4">
            <div className="rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900/90 overflow-hidden">
              <div className="aspect-[16/10] sm:aspect-video max-h-[42vh] bg-zinc-900 relative overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              </div>
              <div className="h-14 bg-zinc-950/70 border-t border-white/10" />
            </div>
          </div>
        )}

        {!loading && (
          <>
            <div className="max-w-2xl mx-auto px-3 sm:px-4 mb-3">
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs text-center">
                <InfoIcon className="w-4 h-4 shrink-0" />
                <p>
                  Note: This results will not be included in streak or any other daily game stats
                </p>
              </div>
            </div>
            <ImagesContainer
              buttonLogic={buttonLogic}
              setButtonLogic={setButtonLogic}
              currentIndexFromButton={currentIndexFromButton}
              currentIndexFromStorage={currentIndexFromStorage}
              setCurrentIndexFromButton={setCurrentIndexFromButton}
              gameStatus={gameStatus}
              dayCount={day}
            />
            <Game
              currentIndex={currentIndexFromStorage}
              setCurrentIndex={setCurrentIndexFromStorage}
              currentIndexFromButton={currentIndexFromButton}
              setCurrentIndexFromButton={setCurrentIndexFromButton}
              currentGuesses={currentGuesses}
              setCurrentGuesses={setCurrentGuesses}
              gameStatus={gameStatus}
              setGameStatus={setGameStatus}
              day={day}
              setDay={setDay}
              movie={movie}
              contributor={contributor}
              timeTravelled={isTimeTravelled(timeTravelDate)}
              contributorTwitterId={contributorTwitterId}
              shareText={shareText}
              setShareText={setShareText}
              moviesList={moviesList}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

TimeTravel.propTypes = {
  moviesList: PropTypes.array,
  theme: PropTypes.string,
  onToggleTheme: PropTypes.func,
  onOpenRules: PropTypes.func
};

export default TimeTravel;
