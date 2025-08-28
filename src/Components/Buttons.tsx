import type { ReactElement } from "react";

export const Buttons = (): ReactElement => {
  return (
    <article className="article-buttons">
      <span className="material-symbols-outlined">shuffle</span>
      <span className="material-symbols-outlined">skip_previous</span>
      <span className="material-symbols-outlined playButton">play_circle</span>
      <span className="material-symbols-outlined">skip_next</span>
    </article>
  );
};
