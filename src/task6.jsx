import { useRef } from "react";
import songs from "./assets/songs.mp3"
import songss from "./assets/songss.mp3"
export default function AudioPlayers() {
  let audio1Ref = useRef(null);
  let audio2Ref = useRef(null);

  let playAudio1 = () => {
    audio2Ref.current.pause();
    audio2Ref.current.currentTime = 0;
    audio1Ref.current.play();
  };
  let playAudio2 = () => {
    audio1Ref.current.pause();
    audio1Ref.current.currentTime = 0;
    audio2Ref.current.play();
  };

  return (
    <>
    <h1>Task4</h1>
    <div>
      <h3> Audio Player 1</h3>
      <audio ref={audio1Ref} src={songs}/>
      <button onClick={playAudio1}>Play Audio 1</button>

      <h3> Audio Player 2</h3>
      <audio ref={audio2Ref} src={songss} />
      <button onClick={playAudio2}>Play Audio 2</button>
    </div>
    </>
  );
}