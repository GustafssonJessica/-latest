import type { ReactElement } from "react";

interface iHeaderProps {
  title: string;
}

export const Header = ({ title }: iHeaderProps): ReactElement => {
  return <header>
   <h1 className="header">Playlist - {title} </h1>
  </header>

};
