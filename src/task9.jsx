import { useRef, useState } from "react";
import song from "./assets/songs.mp3";
export default function AudioPlayer() {
  let audioRef = useRef(null);
  let [Playing, setPlaying] = useState(false);

  let playPause = () => {
    Playing
      ? audioRef.current.pause()
      : audioRef.current.play();

    setPlaying(!Playing);
  };

  return (
    <div>
      <audio 
        ref={audioRef}
        src={song}
        onEnded={() => setPlaying(false)}
      />

      <button onClick={playPause}>
        {Playing ? "Pause" : "Play"}
      </button>

      <p>{Playing ? "Playing..." : "Paused"}</p>
    </div>
  );
}
