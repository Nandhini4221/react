import { useRef } from "react";
import video from "./assets/vedio.mp4";
import nadhini from "./assets/naruto1.jpg"
export default function VideoPlayers() {
  let videoRef = useRef(null);

  let PauseReset = () => {
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <>
      <h1>Task3</h1>
      <div>
        <video ref={videoRef} width="300" controls src={video} />
        <br />
        <br />
        <button onClick={PauseReset}>Pause & Reset</button>
        {/* <img src={nadhini} style={{width:"200px", height:"200px"}} alt="" /> */}
      </div>
    </>
  );
}
