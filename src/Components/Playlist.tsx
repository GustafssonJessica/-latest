import type { ReactElement } from "react";

export interface IPlayListProps {
  imageSrc: string;
  imageAlt: string;
  songTitle: string;
  albumTitle: string;
}

export const Playlist = ({
  imageSrc,
  imageAlt,
  songTitle,
  albumTitle,
}: IPlayListProps): ReactElement => {
  return (
    <article className="playlist-article">
      <img className="imgPlaylist" src={imageSrc} alt={imageAlt} />
      <div className="playlistText">
        <p>{songTitle}</p>
        <p>{albumTitle}</p>
      </div>
      <span className="material-symbols-outlined">play_arrow</span>
    </article>
  );
};
