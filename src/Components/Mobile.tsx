import type { ReactElement } from "react";
import { Buttons } from "./Buttons";

export interface IMobileProps {
  imageSrc: string;
  imageAlt: string;
  songTitle: string;
  songAlbum: string;
}

export const Mobile = ({
  imageSrc,
  imageAlt,
  songTitle,
  songAlbum,
}: IMobileProps): ReactElement => {
  return (
    <article className = "mobile-article">
      <img src={imageSrc} alt={imageAlt} />
      <div className = "songInfo">
      <p>{songTitle}</p>
      <p>{songAlbum}</p>
      </div>
      <Buttons />
    </article>
  );
};
