import React from "react";
import { composeShareText } from "../utils/constants";
import PropTypes from "prop-types";
import twitterShare from "../assets/twitter.png";
import fbShare from "../assets/fb.png";
import whatsappShare from "../assets/whatsapp.png";
import NextGameTimer from "./NextGameTimer";
import ShareButton from "./ShareButton";

const ShareResults = ({
  shareText,
  setShareText,
  currentIndex,
  gameStatus,
  dayCount,
  isTimeTravelled
}) => {
  const socialShare = (app) => {
    switch (app) {
      case "twitter":
        window.gtag?.("event", "twitter_share", { event_category: "social_share" });
        window.open(
          "https://twitter.com/intent/tweet?text=" +
            encodeURIComponent(
              composeShareText(gameStatus, dayCount, isTimeTravelled, currentIndex)
            ),
          "_blank"
        );
        break;
      case "facebook":
        window.gtag?.("event", "facebook_share", { event_category: "social_share" });
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=https://pattukunte-pattucheera.netlify.app/&quote=${encodeURIComponent(
            composeShareText(gameStatus, dayCount, isTimeTravelled, currentIndex)
          )}`,
          "_blank"
        );
        break;
      case "whatsapp":
        window.gtag?.("event", "whatsapp_share", { event_category: "social_share" });
        window.open(
          `https://wa.me?text=${encodeURIComponent(
            composeShareText(gameStatus, dayCount, isTimeTravelled, currentIndex)
          )}`,
          "_blank"
        );
        break;
      default:
        break;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-5 px-3 sm:px-0 animate-fade-in-up">
      <div className="rounded-2xl border border-amber-900/10 dark:border-amber-400/15 bg-[#fffdf8]/85 dark:bg-[#161013]/85 backdrop-blur-xl p-4 sm:p-5 shadow-lg shadow-amber-950/5 dark:shadow-black/40 flex flex-col items-center gap-4">
        {!isTimeTravelled && <NextGameTimer />}

        <ShareButton
          shareText={shareText}
          setShareText={setShareText}
          currentIndex={currentIndex}
          gameStatus={gameStatus}
          dayCount={dayCount}
          isTimeTravelled={isTimeTravelled}
        />

        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            aria-label="Share on Twitter"
            onClick={() => socialShare("twitter")}
            className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 flex items-center justify-center transition-transform active:scale-95">
            <img className="w-6 h-6 object-contain" src={twitterShare} alt="twitter-share" />
          </button>

          <button
            type="button"
            aria-label="Share on WhatsApp"
            onClick={() => socialShare("whatsapp")}
            className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 flex items-center justify-center transition-transform active:scale-95">
            <img className="w-6 h-6 object-contain" src={whatsappShare} alt="whatsapp-share" />
          </button>

          <button
            type="button"
            aria-label="Share on Facebook"
            onClick={() => socialShare("facebook")}
            className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 flex items-center justify-center transition-transform active:scale-95">
            <img className="w-6 h-6 object-contain" src={fbShare} alt="facebook-share" />
          </button>
        </div>
      </div>
    </div>
  );
};

ShareResults.propTypes = {
  shareText: PropTypes.string,
  setShareText: PropTypes.func,
  currentIndex: PropTypes.number,
  gameStatus: PropTypes.string,
  dayCount: PropTypes.number,
  isTimeTravelled: PropTypes.bool
};

export default ShareResults;
