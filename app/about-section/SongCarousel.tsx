"use client";

import SongCard from "./SongCard";
import { songs as localSongs, SongProps } from "./songDetails";
import "../animations/animate.css";
import type { SanitySong } from "../../sanity/lib/types";

type SongCarouselProps = {
  songs?: SanitySong[] | null;
};

const SongCarousel = ({ songs }: SongCarouselProps) => {
  const cmsSongs: SongProps[] | null =
    songs && songs.length > 0
      ? songs
          .filter((s) => s.imageUrl)
          .map((s) => ({
            title: s.title,
            artist: s.artist,
            link: s.link || "#",
            image: s.imageUrl as string,
          }))
      : null;

  const list = cmsSongs && cmsSongs.length > 0 ? cmsSongs : localSongs;

  return (
    <div className="animate absolute bottom-5 flex w-[1100%] border-[1px] border-[var(--bg)] sm:w-[680%] md:w-[710%] lg:w-[600%] xl:w-[400%]">
      <div className="mx-auto flex w-[50%] justify-around gap-1  lg:my-[1px]">
        {list.map((song: SongProps, index) => (
          <SongCard
            key={`a-${index}-${song.title}`}
            title={song.title}
            artist={song.artist}
            image={song.image}
            link={song.link}
          />
        ))}
      </div>
      <div className="mx-auto flex w-[50%] justify-around gap-1  lg:my-[1px]">
        {list.map((song: SongProps, index) => (
          <SongCard
            key={`b-${index}-${song.title}`}
            title={song.title}
            artist={song.artist}
            image={song.image}
            link={song.link}
          />
        ))}
      </div>
    </div>
  );
};

export default SongCarousel;
