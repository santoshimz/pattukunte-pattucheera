import React from "react";
import ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import ShareButton from "./ShareButton";
import { GAME_STATUS } from "../utils/constants";

describe("ShareButton component", () => {
  let container;
  const originalShare = navigator.share;
  const originalClipboard = navigator.clipboard;
  const originalExecCommand = document.execCommand;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    window.gtag = jest.fn();
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    container = null;
    Object.defineProperty(navigator, "share", { value: originalShare, configurable: true });
    Object.defineProperty(navigator, "clipboard", {
      value: originalClipboard,
      configurable: true
    });
    document.execCommand = originalExecCommand;
  });

  test("falls back safely when navigator.share and navigator.clipboard are undefined", async () => {
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
    document.execCommand = jest.fn(() => true);
    const setShareText = jest.fn();

    act(() => {
      ReactDOM.render(
        <ShareButton
          shareText="SHARE"
          setShareText={setShareText}
          currentIndex={2}
          gameStatus={GAME_STATUS.COMPLETED}
          dayCount={100}
          isTimeTravelled={false}
        />,
        container
      );
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(document.execCommand).toHaveBeenCalledWith("copy");
    expect(setShareText).toHaveBeenCalledWith("COPIED");
  });

  test("uses navigator.clipboard.writeText when navigator.share is unavailable", async () => {
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    const writeText = jest.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true
    });
    const setShareText = jest.fn();

    act(() => {
      ReactDOM.render(
        <ShareButton
          shareText="SHARE"
          setShareText={setShareText}
          currentIndex={3}
          gameStatus={GAME_STATUS.COMPLETED}
          dayCount={100}
          isTimeTravelled={false}
        />,
        container
      );
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(setShareText).toHaveBeenCalledWith("COPIED");
  });

  test("uses navigator.share when available", async () => {
    const shareMock = jest.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "share", { value: shareMock, configurable: true });
    const setShareText = jest.fn();

    act(() => {
      ReactDOM.render(
        <ShareButton
          shareText="SHARE"
          setShareText={setShareText}
          currentIndex={1}
          gameStatus={GAME_STATUS.COMPLETED}
          dayCount={100}
          isTimeTravelled={true}
        />,
        container
      );
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(shareMock).toHaveBeenCalledTimes(1);
    expect(setShareText).not.toHaveBeenCalled();
  });
});

