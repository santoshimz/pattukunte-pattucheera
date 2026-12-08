import Modal from "react-modal";
import React from "react";
import PropTypes from "prop-types";
import imageIcon from "../assets/image.png";
import viewIcon from "../assets/view.png";
import numberFiveIcon from "../assets/number-five.png";
import { CloseIcon } from "./Icons";

const RulesModal = ({ openRulesModal, setOpenRulesModal }) => {
  return (
    <Modal
      className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-3xl border border-amber-900/15 dark:border-amber-400/20 bg-[#fffdf8]/95 dark:bg-[#161013]/95 backdrop-blur-2xl text-stone-900 dark:text-[#faf5eb] p-5 sm:p-6 shadow-2xl outline-none"
      isOpen={openRulesModal}
      onRequestClose={() => setOpenRulesModal(false)}
      ariaHideApp={false}
      closeTimeoutMS={180}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">How to Play</h3>
          <p className="text-xs text-stone-500 dark:text-amber-200/60">
            Guess today&apos;s Tollywood blockbuster in 5 frames
          </p>
        </div>
        <button
          type="button"
          aria-label="Close instructions"
          onClick={() => setOpenRulesModal(false)}
          className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition-colors">
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3 text-sm leading-relaxed">
        <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/20">
          <div className="w-11 h-11 rounded-xl bg-white/80 dark:bg-white/10 flex items-center justify-center shrink-0 p-2">
            <img className="w-full h-full object-contain" src={imageIcon} alt="Frame clue" />
          </div>
          <p className="text-zinc-800 dark:text-zinc-200">
            Use the image provided to guess the name of the movie.
          </p>
        </div>

        <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <div className="w-11 h-11 rounded-xl bg-white/80 dark:bg-white/10 flex items-center justify-center shrink-0 p-2">
            <img className="w-full h-full object-contain" src={viewIcon} alt="New frame reveal" />
          </div>
          <p className="text-zinc-800 dark:text-zinc-200">
            If you get a guess wrong a new image from the same movie is revealed.
          </p>
        </div>

        <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-11 h-11 rounded-xl bg-white/80 dark:bg-white/10 flex items-center justify-center shrink-0 p-2">
            <img className="w-full h-full object-contain" src={numberFiveIcon} alt="Five chances" />
          </div>
          <p className="text-zinc-800 dark:text-zinc-200">
            You have five chances to guess the movie
          </p>
        </div>
      </div>
    </Modal>
  );
};

RulesModal.propTypes = {
  openRulesModal: PropTypes.bool,
  setOpenRulesModal: PropTypes.func
};

export default RulesModal;
