import React, { Suspense, lazy } from "react";
import "./styles/App.css";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./components/banner";
import RulesModal from "./components/RulesModal";
import { missingMovies } from "./utils/constants";

const TimeTravel = lazy(() => import("./pages/TimeTravel"));

const App = () => {
  const [moviesList, setMoviesList] = React.useState([]);
  const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "dark"
  );
  const [openRulesModal, setOpenRulesModal] = React.useState(false);

  React.useEffect(() => {
    const html = document.querySelector("html");
    if (!localStorage.getItem("theme")) {
      localStorage.setItem("theme", "dark");
      html.classList.add("dark");
    } else if (
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      html.classList.add(localStorage.getItem("theme"));
    }

    fetch(`${process.env.REACT_APP_S3}/movies.json`)
      .then((response) => response.json())
      .then((movies) => {
        const moviesSet = new Set(movies);
        missingMovies.forEach((mv) => {
          if (!moviesSet.has(mv)) {
            movies.push(mv);
          }
        });
        setMoviesList(movies);
      })
      .catch((error) => console.log(error));
  }, []);

  React.useEffect(() => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0c080a" : "#fdfaf5");
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
    const html = document.querySelector("html");
    if (nextTheme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  };

  return (
    <div
      id="content"
      className="relative min-h-screen w-full overflow-x-hidden bg-[#fdfaf5] dark:bg-[#0c080a] text-[#1c1412] dark:text-[#faf5eb] transition-colors duration-200">
      {/* Subtle Tollywood marquee spotlight & heritage motif backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] rounded-full bg-amber-500/15 dark:bg-amber-500/12 blur-3xl" />
        <div className="absolute top-1/4 -left-24 w-72 h-72 rounded-full bg-rose-600/10 dark:bg-rose-600/15 blur-3xl" />
        <div className="absolute bottom-0 -right-24 w-80 h-80 rounded-full bg-orange-500/10 dark:bg-amber-600/10 blur-3xl" />
        <svg
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[34rem] h-[34rem] text-amber-700/[0.045] dark:text-amber-400/[0.035]"
          viewBox="0 0 200 200"
          fill="none">
          <circle
            cx="100"
            cy="100"
            r="92"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 5"
          />
          <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.75" />
          <circle
            cx="100"
            cy="100"
            r="52"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2 4"
          />
          <path
            d="M100 8 L112 48 L152 36 L128 72 L168 88 L128 104 L152 140 L112 128 L100 168 L88 128 L48 140 L72 104 L32 88 L72 72 L48 36 L88 48 Z"
            stroke="currentColor"
            strokeWidth="0.6"
          />
        </svg>
      </div>

      <RulesModal openRulesModal={openRulesModal} setOpenRulesModal={setOpenRulesModal} />

      <div className="relative z-10">
        {process.env.REACT_APP_BANNER && <Banner />}
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
              </div>
            }>
            <Routes>
              <Route
                exact
                path="/timetravel"
                element={
                  <TimeTravel
                    moviesList={moviesList}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    onOpenRules={() => setOpenRulesModal(true)}
                  />
                }
              />
              <Route
                path="/*"
                element={
                  <Home
                    moviesList={moviesList}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    onOpenRules={() => setOpenRulesModal(true)}
                  />
                }
              />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;
