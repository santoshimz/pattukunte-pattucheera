import React from "react";
import { CloseIcon, InfoIcon } from "./Icons";

const Banner = () => {
  const [bannerText, setBannerText] = React.useState(process.env.REACT_APP_BANNER);
  return (
    bannerText && (
      <div className="w-full bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 px-4 py-2.5">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 min-w-0">
            <InfoIcon className="w-4 h-4 shrink-0 text-amber-500" />
            <span
              className="banner-text truncate sm:whitespace-normal"
              dangerouslySetInnerHTML={{ __html: bannerText }}
            />
          </div>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setBannerText("")}
            className="p-1.5 rounded-lg hover:bg-amber-500/15 transition-colors shrink-0">
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    )
  );
};

Banner.propTypes = {};

export default Banner;
