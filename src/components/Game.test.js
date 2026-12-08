import React from "react";
import ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import Game from "./Game";
import { GAME_STATUS, MAX_ATTEMPTS } from "../utils/constants";

describe("Game component", () => {
  let container;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    jest.useFakeTimers();
    window.gtag = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    container = null;
  });

  test("TimeTravel fail on max attempts does not throw when stats/modal props are omitted", () => {
    const setCurrentIndex = jest.fn();
    const setCurrentIndexFromButton = jest.fn();
    const setCurrentGuesses = jest.fn();
    const setGameStatus = jest.fn();

    act(() => {
      ReactDOM.render(
        <Game
          currentIndex={MAX_ATTEMPTS}
          setCurrentIndex={setCurrentIndex}
          setCurrentIndexFromButton={setCurrentIndexFromButton}
          currentGuesses="Guess1,Guess2,Guess3,Guess4"
          setCurrentGuesses={setCurrentGuesses}
          gameStatus={GAME_STATUS.RUNNING}
          setGameStatus={setGameStatus}
          day={100}
          movie="RRR"
          timeTravelled={true}
          moviesList={["RRR", "Baahubali"]}
        />,
        container
      );
    });

    const skipButton = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent === "Skip"
    );
    expect(skipButton).toBeTruthy();

    act(() => {
      skipButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(setGameStatus).toHaveBeenCalledWith(GAME_STATUS.FAILED);
    expect(setCurrentGuesses).toHaveBeenCalledWith("Guess1,Guess2,Guess3,Guess4,Skipped");

    act(() => {
      jest.runAllTimers();
    });
  });

  test("TimeTravel win does not throw when stats/modal props are omitted", () => {
    const setGameStatus = jest.fn();

    act(() => {
      ReactDOM.render(
        <Game
          currentIndex={1}
          setCurrentIndex={jest.fn()}
          setCurrentIndexFromButton={jest.fn()}
          currentGuesses=""
          setCurrentGuesses={jest.fn()}
          gameStatus={GAME_STATUS.RUNNING}
          setGameStatus={setGameStatus}
          day={100}
          movie="Skipped"
          timeTravelled={true}
          moviesList={["RRR"]}
        />,
        container
      );
    });

    const skipButton = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent === "Skip"
    );

    act(() => {
      skipButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(setGameStatus).toHaveBeenCalledWith(GAME_STATUS.COMPLETED);

    act(() => {
      jest.runAllTimers();
    });
  });

  test("Home mode updates stats, guess distribution, lastPlayedGame, and opens stats modal", () => {
    const setGameStatus = jest.fn();
    const setCurrentGuesses = jest.fn();
    const setStats = jest.fn();
    const setOpenStatsModal = jest.fn();
    const setGuessDistribution = jest.fn();
    const setLastPlayedGame = jest.fn();

    act(() => {
      ReactDOM.render(
        <Game
          currentIndex={MAX_ATTEMPTS}
          setCurrentIndex={jest.fn()}
          setCurrentIndexFromButton={jest.fn()}
          currentGuesses="A,B,C,D"
          setCurrentGuesses={setCurrentGuesses}
          gameStatus={GAME_STATUS.RUNNING}
          setGameStatus={setGameStatus}
          day={50}
          setStats={setStats}
          gameStats={{ gamesPlayed: 4, gamesWon: 3, currentStreak: 2, maxStreak: 3 }}
          guessDistribution={JSON.stringify({ 1: 1, 2: 1, 3: 1, 4: 0, 5: 0 })}
          setGuessDistribution={setGuessDistribution}
          setOpenStatsModal={setOpenStatsModal}
          lastPlayedGame={49}
          setLastPlayedGame={setLastPlayedGame}
          movie="RRR"
          moviesList={["RRR"]}
        />,
        container
      );
    });

    const skipButton = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent === "Skip"
    );

    act(() => {
      skipButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(setGameStatus).toHaveBeenCalledWith(GAME_STATUS.FAILED);
    expect(setCurrentGuesses).toHaveBeenCalledWith("A,B,C,D,Skipped");
    expect(setStats).toHaveBeenCalledWith(
      JSON.stringify({
        gamesPlayed: 5,
        gamesWon: 3,
        currentStreak: 0,
        maxStreak: 3
      })
    );
    expect(setLastPlayedGame).toHaveBeenCalledWith(50);

    expect(setOpenStatsModal).not.toHaveBeenCalled();
    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(setOpenStatsModal).toHaveBeenCalledWith(true);
  });

  test("Home mode win updates stats, guess distribution, streak, and opens stats modal", () => {
    const setGameStatus = jest.fn();
    const setStats = jest.fn();
    const setOpenStatsModal = jest.fn();
    const setGuessDistribution = jest.fn();
    const setLastPlayedGame = jest.fn();

    act(() => {
      ReactDOM.render(
        <Game
          currentIndex={2}
          setCurrentIndex={jest.fn()}
          setCurrentIndexFromButton={jest.fn()}
          currentGuesses="A"
          setCurrentGuesses={jest.fn()}
          gameStatus={GAME_STATUS.RUNNING}
          setGameStatus={setGameStatus}
          day={50}
          setStats={setStats}
          gameStats={{ gamesPlayed: 4, gamesWon: 3, currentStreak: 2, maxStreak: 2 }}
          guessDistribution={JSON.stringify({ 1: 1, 2: 1, 3: 1, 4: 0, 5: 0 })}
          setGuessDistribution={setGuessDistribution}
          setOpenStatsModal={setOpenStatsModal}
          lastPlayedGame={49}
          setLastPlayedGame={setLastPlayedGame}
          movie="Skipped"
          moviesList={["RRR"]}
        />,
        container
      );
    });

    const skipButton = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent === "Skip"
    );

    act(() => {
      skipButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(setGameStatus).toHaveBeenCalledWith(GAME_STATUS.COMPLETED);
    expect(setGuessDistribution).toHaveBeenCalledWith(
      JSON.stringify({ 1: 1, 2: 2, 3: 1, 4: 0, 5: 0 })
    );
    expect(setStats).toHaveBeenCalledWith(
      JSON.stringify({
        gamesPlayed: 5,
        gamesWon: 4,
        currentStreak: 3,
        maxStreak: 3
      })
    );
    expect(setLastPlayedGame).toHaveBeenCalledWith(50);

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(setOpenStatsModal).toHaveBeenCalledWith(true);
  });

  test("Clicking submit without a selected movie does not crash or mutate state", () => {
    const setGameStatus = jest.fn();
    const setCurrentIndex = jest.fn();
    const setCurrentGuesses = jest.fn();

    act(() => {
      ReactDOM.render(
        <Game
          currentIndex={1}
          setCurrentIndex={setCurrentIndex}
          setCurrentIndexFromButton={jest.fn()}
          currentGuesses=""
          setCurrentGuesses={setCurrentGuesses}
          gameStatus={GAME_STATUS.RUNNING}
          setGameStatus={setGameStatus}
          day={50}
          movie="RRR"
          moviesList={["RRR"]}
        />,
        container
      );
    });

    const submitButton = Array.from(container.querySelectorAll("button")).find(
      (btn) => btn.textContent === "submit"
    );

    act(() => {
      submitButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(setGameStatus).not.toHaveBeenCalled();
    expect(setCurrentIndex).not.toHaveBeenCalled();
    expect(setCurrentGuesses).not.toHaveBeenCalled();
  });
});

