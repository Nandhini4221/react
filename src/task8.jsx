import { useRef } from "react";
import song from "./assets/songs.mp3";

export default function VolumeControl() {
  let audioRef = useRef(null);

  return (
    <div style={containerStyle}>
      <h1> Volume Control</h1>

      <div style={boxStyle}>
        <audio ref={audioRef} src={song} controls />

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          defaultValue="1"
          onChange={(e) =>
            (audioRef.current.volume = e.target.value)
          }
        />
      </div>
    </div>
  );
}

let containerStyle = {
  minHeight: "100vh",
  background: "linear-gradient(to right, #74ebd5, #9face6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
};

let boxStyle = {
  backgroundColor: "white",
  padding: "20px 30px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  textAlign: "center",
};
