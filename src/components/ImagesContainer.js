import React from "react";
import PropTypes from "prop-types";
import { GAME_STATUS, isProduction, MAX_ATTEMPTS } from "../utils/constants";
import { LockIcon } from "./Icons";

const ImagesContainer = ({
  buttonLogic,
  setButtonLogic,
  currentIndexFromButton,
  currentIndexFromStorage,
  setCurrentIndexFromButton,
  gameStatus,
  dayCount
}) => {
  const activeIndex = buttonLogic ? currentIndexFromButton : currentIndexFromStorage;
  const unlockedCount =
    gameStatus !== GAME_STATUS.COMPLETED ? currentIndexFromStorage : MAX_ATTEMPTS;

  const buildImageUrl = React.useCallback(
    (index) =>
      `${(process.env.REACT_APP_CDN_URL || "").trim()}${
        isProduction() ? "/" + dayCount : ""
      }/${index.toString()}.jpg`,
    [dayCount]
  );

  const activeSrc = buildImageUrl(activeIndex);
  const [loadedSrc, setLoadedSrc] = React.useState("");

  React.useEffect(() => {
    for (let i = 1; i <= unlockedCount; i++) {
      const img = new window.Image();
      img.src = buildImageUrl(i);
    }
  }, [buildImageUrl, unlockedCount]);

  const isLoading = loadedSrc !== activeSrc;

  return (
    <section className="w-full max-w-2xl mx-auto px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-2xl border border-amber-900/15 dark:border-amber-400/20 bg-[#120b0d] shadow-xl shadow-amber-950/15 dark:shadow-black/60">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-amber-400/15 bg-gradient-to-r from-[#1a0f13] via-[#140c0f] to-[#1a0f13] text-xs text-stone-400">
          <span className="font-semibold tracking-wider uppercase text-[11px] text-amber-400">
            Scene {activeIndex} of {MAX_ATTEMPTS}
          </span>
          <span className="tabular-nums text-[11px] text-amber-200/70">
            {unlockedCount}/{MAX_ATTEMPTS} revealed
          </span>
        </div>

        <div className="relative w-full aspect-[16/10] sm:aspect-video max-h-[42vh] bg-[#090507] flex items-center justify-center overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 bg-[#140c0f] overflow-hidden" aria-hidden="true">
              <div className="h-full w-full bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" />
            </div>
          )}
          <img
            alt={`Movie frame ${activeIndex}`}
            decoding="async"
            onLoad={() => setLoadedSrc(activeSrc)}
            onError={() => setLoadedSrc(activeSrc)}
            className={`w-full h-full object-contain transition-all duration-300 ease-out ${
              isLoading ? "opacity-0 scale-[1.015]" : "opacity-100 scale-100"
            }`}
            src={activeSrc}
          />
        </div>

        <div className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#120b0d]/95 backdrop-blur-md border-t border-amber-400/15">
          {Array.from({ length: MAX_ATTEMPTS }, (_, index) => {
            const frameNum = index + 1;
            const isUnlocked = frameNum <= unlockedCount;
            const isActive = frameNum === activeIndex;

            if (!isUnlocked) {
              return (
                <span
                  key={frameNum}
                  aria-label={`Frame ${frameNum} locked`}
                  className="inline-flex items-center justify-center gap-1 min-w-[44px] h-10 px-2.5 rounded-xl border border-amber-400/10 bg-white/[0.03] text-stone-500 text-xs font-medium select-none">
                  <LockIcon className="w-3 h-3" />
                  <span>{frameNum}</span>
                </span>
              );
            }

            return (
              <button
                key={frameNum}
                type="button"
                aria-label={`View frame ${frameNum}`}
                aria-pressed={isActive}
                onClick={() => {
                  setCurrentIndexFromButton(frameNum);
                  setButtonLogic(true);
                }}
                className={`inline-flex items-center justify-center min-w-[44px] h-10 px-3 rounded-xl text-sm font-semibold tabular-nums transition-all active:scale-95 ${
                  frameNum === currentIndexFromStorage && currentIndexFromStorage > 1
                    ? "animate-pop"
                    : ""
                } ${
                  isActive
                    ? "bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-md shadow-amber-500/30 ring-2 ring-amber-300/60"
                    : "bg-white/10 text-amber-50 hover:bg-white/20 border border-amber-400/15"
                }`}>
                {frameNum}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

ImagesContainer.propTypes = {
  buttonLogic: PropTypes.bool,
  setButtonLogic: PropTypes.func,
  currentIndexFromButton: PropTypes.number,
  currentIndexFromStorage: PropTypes.number,
  setCurrentIndexFromButton: PropTypes.func,
  gameStatus: PropTypes.string,
  dayCount: PropTypes.number
};

export default ImagesContainer;
