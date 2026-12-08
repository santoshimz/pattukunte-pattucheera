import React from "react";
import { githubRepoLink } from "../utils/constants";
import { GitHubIcon } from "./Icons";

const Footer = () => {
  return (
    <footer className="w-full max-w-2xl mx-auto px-4 pt-6 pb-20 sm:pb-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <a
          className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          href={githubRepoLink}
          target="_blank"
          rel="noreferrer">
          <GitHubIcon className="w-3.5 h-3.5" />
          <span>Open Source</span>
        </a>
        {process.env.REACT_APP_FormsLink && (
          <>
            <span aria-hidden="true">·</span>
            <a
              className="hover:text-amber-500 transition-colors"
              href={process.env.REACT_APP_FormsLink}
              target="_blank"
              rel="noreferrer">
              Submit movie frames
            </a>
          </>
        )}
      </div>
    </footer>
  );
};

Footer.propTypes = {};

export default Footer;
