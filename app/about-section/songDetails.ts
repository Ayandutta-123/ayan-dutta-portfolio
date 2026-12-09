export type SongProps = {
  title: string;
  artist: string;
  image: string | any;
  link: string;
};

export const songs = [
  {
    title: "Black To Back",
    artist: "Amy Winehouse",
    image: require(".//../../public/songs/black-to-back.jpg"),
    link: "https://open.spotify.com/track/30FURVTCpbKyykjSEQzGkH?si=6b015774817e4aba",
  },
  {
    title: "Beanie Song",
    artist: "Chezile",
    image: require(".//../../public/songs/beanie-song.jpg"),
    link: "https://open.spotify.com/track/5e0b9LgOfi3aJSKXFcOWRe?si=f23f412b55964817",
  },
  {
    title: "Feel It Still",
    artist: "The Man",
    image: require(".//../../public/songs/feel-it-still.jpg"),
    link: "https://open.spotify.com/track/6QgjcU0zLnzq5OrUoSZ3OK?si=a6596d67e17449f7",
  },
  {
    title: "Feel Me",
    artist: "Selena Gomez",
    image: require(".//../../public/songs/feel-me.jpg"),
    link: "https://open.spotify.com/track/4mt7C6wYeTUWDDk7xKym9w?si=e446e64e4d014705",
  },
  {
    title: "I Was Never There",
    artist: "The Weeknd",
    image: require(".//../../public/songs/I-was-never-there.jpg"),
    link: "https://open.spotify.com/track/1cKHdTo9u0ZymJdPGSh6nq?si=301d50ce8a1e4078",
  },
  {
    title: "Not Like Us",
    artist: "Kendrick Lamar",
    image: require(".//../../public/songs/not-like-us.jpg"),
    link: "https://open.spotify.com/track/6AI3ezQ4o3HUoP6Dhudph3?si=9e1dfe490fc34949",
  },
  {
    title: "When I Grow Up",
    artist: "NF",
    image: require(".//../../public/songs/when-i-grow-up.jpg"),
    link: "https://open.spotify.com/track/5rLyYxZNzca00ENADO9m54?si=f0bd3f4b3cb34974",
  },
  {
    title: "Hold On",
    artist: "Chord Overstreet",
    image: require(".//../../public/songs/hold.jpg"),
    link: "https://open.spotify.com/track/5vjLSffimiIP26QG5WcN2K?si=788fbefa5b724986",
  },
  {
    title: "Easy on me",
    artist: "Adele",
    image: require(".//../../public/songs/easy-on-me.jpg"),
    link: "https://open.spotify.com/track/46IZ0fSY2mpAiktS3KOqds?si=f9955af7e8aa4f4b",
  },
];
