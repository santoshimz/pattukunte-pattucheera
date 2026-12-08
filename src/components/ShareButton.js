import React from "react";
import { composeShareText } from "../utils/constants";
import PropTypes from "prop-types";
import { ShareIcon } from "./Icons";

const fallbackCopyText = (text) => {
  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  if (typeof textarea.setSelectionRange === "function") {
    textarea.setSelectionRange(0, text.length);
  }
  let copied = false;
  try {
    copied = typeof document.execCommand === "function" && document.execCommand("copy");
  } catch (err) {
    console.log(err);
  }
  document.body.removeChild(textarea);
  return copied;
};

const ShareButton = ({
  shareText,
  setShareText,
  currentIndex,
  gameStatus,
  dayCount,
  isTimeTravelled
}) => {
  const copyText = async () => {
    window.gtag?.("event", "share_clicked", { event_category: "share_clicked" });
    const text = composeShareText(gameStatus, dayCount, isTimeTravelled, currentIndex);

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Pattukunte PattuCheera",
          text
        });
      } catch (err) {
        console.log(err);
      }
      return;
    }

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setShareText?.("COPIED");
        return;
      } catch (err) {
        console.log(err);
      }
    }

    if (fallbackCopyText(text)) {
      setShareText?.("COPIED");
    }
  };

  return (
    <button
      type="button"
      className="w-full sm:w-auto min-w-[180px] min-h-[46px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-semibold text-sm tracking-wide shadow-lg shadow-emerald-500/20 inline-flex items-center justify-center gap-2 transition-all active:scale-95"
      onClick={copyText}>
      <ShareIcon className="w-4 h-4" />
      <span>{shareText}</span>
    </button>
  );
};

ShareButton.propTypes = {
  shareText: PropTypes.string,
  setShareText: PropTypes.func,
  currentIndex: PropTypes.number,
  gameStatus: PropTypes.string,
  dayCount: PropTypes.number,
  isTimeTravelled: PropTypes.bool
};

export default ShareButton;
