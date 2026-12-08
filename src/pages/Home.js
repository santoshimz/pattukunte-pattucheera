import React from "react";
import "../styles/App.css";
import { useLocalStorage } from "../hooks/useLocalStorage";
import PropTypes from "prop-types";
import {
  GAME_STATUS,
  getDayCount,
  intialGuessDistribution,
  isProduction
} from "../utils/constants";

import Game from "../components/Game";
import Stats from "../components/Stats";
import ImagesContainer from "../components/ImagesContainer";
import Header from "../components/Header";
import Footer from "../components/Footer";

const initialStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0
};

const Home = ({ timeTravelDate, moviesList, theme, onToggleTheme, onOpenRules }) => {
  const [currentIndexFromStorage, setCurrentIndexFromStorage] = useLocalStorage("currentIndex", 1);
  const [buttonLogic, setButtonLogic] = React.useState(false);
  const [currentIndexFromButton, setCurrentIndexFromButton] =
    React.useState(currentIndexFromStorage);
  const [currentGuesses, setCurrentGuesses] = useLocalStorage("currentGuesses", "");
  const [gameStatus, setGameStatus] = useLocalStorage("gameStatus", GAME_STATUS.RUNNING);
  const [day, setDay] = useLocalStorage("day", 1);
  const [openStatsModal, setOpenStatsModal] = React.useState(false);
  const [movie, setMovie] = React.useState("");
  const [contributor, setContributor] = React.useState("");
  const [contributorTwitterId, setContributorTwitterId] = React.useState("");
  const [guessDistribution, setGuessDistribution] = useLocalStorage(
    "guessDistribution",
    JSON.stringify(intialGuessDistribution)
  );
  // We want to update stats only once. This has to be idempotent
  const [updateStats, setUpdateStats] = useLocalStorage("updateStats-latest", false);
  const [shareText, setShareText] = React.useState("SHARE");

  const [stats, setStats] = useLocalStorage("stats", JSON.stringify(initialStats));
  const [lastPlayedGame, setLastPlayedGame] = useLocalStorage("lastPlayedGame", "");

  const statsObj = React.useMemo(() => {
    try {
      const parsed = typeof stats === "string" ? JSON.parse(stats) : stats;
      return parsed || initialStats;
    } catch {
      return initialStats;
    }
  }, [stats]);

  const guessData = React.useMemo(() => {
    try {
      const parsed =
        typeof guessDistribution === "string" ? JSON.parse(guessDistribution) : guessDistribution;
      return parsed || intialGuessDistribution;
    } catch {
      return intialGuessDistribution;
    }
  }, [guessDistribution]);

  React.useEffect(() => {
    const dayCount = timeTravelDate >= 0 ? timeTravelDate : getDayCount();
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
      })
      .catch((error) => console.log(error));

    // We had a bug where movies.json was not updated correctly resulting in people losing their streak.
    // This fix will make their current streak same as their max streak
    if (
      (day === 1058 || day === 1059 || day === 1490 || day === 1491) &&
      gameStatus === GAME_STATUS.FAILED &&
      !updateStats
    ) {
      setStats(
        JSON.stringify({
          gamesPlayed: statsObj.gamesPlayed,
          gamesWon: statsObj.gamesWon + 1,
          currentStreak: statsObj.maxStreak + 1,
          maxStreak: statsObj.maxStreak + 1
        })
      );
      setUpdateStats(true);
    }
    if (day !== dayCount) {
      setGameStatus(GAME_STATUS.RUNNING);
      setDay(dayCount);
      setCurrentGuesses("");
      setCurrentIndexFromStorage(1);
    }
    if (window.matchMedia("(display-mode: standalone)").matches) {
      window.gtag?.("event", "playingUsingPWA", { event_category: "pwaInstall" });
      if (localStorage.getItem("pwaInstall") == null) {
        localStorage.setItem("pwaInstall", "installed");
        window.gtag?.("event", "pwaInstall", { event_category: "pwaInstall" });
      }
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") {
          window.location.reload();
        }
      });
    }
  }, [timeTravelDate, setCurrentGuesses, setCurrentIndexFromStorage, setDay, setGameStatus]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        mode="daily"
        dayCount={day}
        currentStreak={statsObj.currentStreak}
        onOpenStats={() => setOpenStatsModal(true)}
        onOpenRules={onOpenRules}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <Stats
        shareText={shareText}
        setShareText={setShareText}
        currentIndex={currentIndexFromStorage}
        gameStatus={gameStatus}
        dayCount={day}
        isTimeTravelled={false}
        openStatsModal={openStatsModal}
        setOpenStatsModal={setOpenStatsModal}
        statsObj={statsObj}
        guessData={guessData}
      />

      <main className="flex-1 w-full">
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
          guessDistribution={guessDistribution}
          setGuessDistribution={setGuessDistribution}
          currentGuesses={currentGuesses}
          setCurrentGuesses={setCurrentGuesses}
          gameStatus={gameStatus}
          setGameStatus={setGameStatus}
          day={day}
          setDay={setDay}
          setStats={setStats}
          stats={stats}
          gameStats={statsObj}
          movie={movie}
          setOpenStatsModal={setOpenStatsModal}
          contributor={contributor}
          contributorTwitterId={contributorTwitterId}
          shareText={shareText}
          setShareText={setShareText}
          lastPlayedGame={lastPlayedGame}
          setLastPlayedGame={setLastPlayedGame}
          moviesList={moviesList}
        />
      </main>

      <Footer />
    </div>
  );
};

Home.propTypes = {
  searchState: PropTypes.object,
  createURL: PropTypes.func,
  onSearchStateChange: PropTypes.func,
  movie: PropTypes.string,
  setMovie: PropTypes.func,
  timeTravelDate: PropTypes.number,
  showLoader: PropTypes.bool,
  moviesList: PropTypes.array,
  theme: PropTypes.string,
  onToggleTheme: PropTypes.func,
  onOpenRules: PropTypes.func
};

export default Home;
