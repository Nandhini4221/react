import { useRef } from "react";
import video from "./assets/vedio.mp4"
export default function HoverVideo() {
  let videoRef = useRef(null);

  return (
    <>
    <h1>Task5</h1>
    <div>
      <video
        ref={videoRef}
        src={video}
        width="300"
        onMouseEnter={() => videoRef.current.play()}
        onMouseLeave={() => videoRef.current.pause()}
      />
    </div>
    </>
  );
}

// import React, { useState, useMemo } from "react";

// export default function ColorChange() {
//   let [Blue, setBlue] = useState(true);

//   let boxStyle = useMemo(() => {
//     return {
//       width: "200px",
//       height: "200px",
//       backgroundColor: Blue ? "skyblue" : "pink",
//       margin: "20px auto",
//       transition: "0.3s",
//     };
//   }, [Blue]);

//   return (
//     <div style={{ textAlign: "center" }}>
//       <h2>Color Change</h2>

//       <div style={boxStyle}></div>

//       <button onClick={() => setBlue(!Blue)}>Change Color</button>

//     </div>
//   );
// }
