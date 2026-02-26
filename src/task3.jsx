import { useRef } from "react";
import video from "./assets/vedio.mp4";

export default function VideoPlayer() {
  let videoRef = useRef(null);

  return (
    <>
      <style>
        {`
          body {
            background: linear-gradient(to right, #667eea, #764ba2);
            font-family: Arial, sans-serif;
            // overflow-x:hidden;
          }

          .video-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            color: white;
          }
            

          .video-box {
            background: rgba(255,255,255,0.1);
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.4);
          }

          video {
            border-radius: 16px;
            border: 2px solid white;
            width:300px;
            height:400px
            
          }

          .controls button {
            margin: 10px;
            padding: 10px 18px;
            font-size: 16px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            background: #ffffff;
            color: #333;
            transition: 0.2s;
          }

          .controls button:hover {
            transform: scale(1.05);
            background: #f1f1f1;
          }
        `}
      </style>


      <div className="video-container">
        <h1> Video Player</h1>

        <div className="video-box">
          <video ref={videoRef} width="300" src={video} />

          <div className="controls">
            <button onClick={() => videoRef.current.play()}>
               Play
            </button>

            <button onClick={() => videoRef.current.pause()}>
               Pause
            </button>

            <button
              onClick={() =>
                (videoRef.current.muted =
                  !videoRef.current.muted)
              }
            >
               Mute / Unmute
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
