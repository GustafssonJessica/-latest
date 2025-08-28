import "./css/App.css";
import { Header } from "./Header";
import { Mobile } from "./Mobile";
import { Playlist } from "./Playlist";

function App() {
  return (
    <>
      <main className="main">
        <Header title="Jessicas sommarfeeling" />
        <div className="container">
          <section>
            <Playlist
              imageSrc="../public/frozen-cheesecake-slice.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />

            <Playlist
              imageSrc="../public/cosy.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />

            <Playlist
              imageSrc="../public/frozen-cheesecake-slice.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />

            <Playlist
              imageSrc="../public/cosy.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />

            <Playlist
              imageSrc="../public/frozen-cheesecake-slice.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />

            <Playlist
              imageSrc="../public/apple-pie.jpg"
              imageAlt="En cosy bild"
              songTitle="Sångtitel"
              albumTitle="Albumtitel"
            />
          </section>
          <section>
            <Mobile
              imageSrc="../public/song-image.png"
              imageAlt="en sångbild"
              songTitle="Du ska inte tro det blir sommar"
              songAlbum="Sommarvisor"
            />
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
