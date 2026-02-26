import React, { useState, useMemo } from "react";

export default function Memo() {
  const [color, setColor] = useState("blue");

  const boxStyle = useMemo(() => {
    return {
      width: "200px",
      height: "200px",
      backgroundColor: color === "blue" ? "skyblue" : "pink",
      margin: "20px auto",
      transition: "0.3s",
    };
  }, [color]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Color Change</h2>

      <div style={boxStyle}></div>
      <button
        onClick={() => setColor("blue")}
        style={{
          backgroundColor: "skyblue",
          color: "black",
          width: "60px",
          height: "30px",
          border: "2px solid white",
        }}
      >
        Blue
      </button>
      <button
        onClick={() => setColor("pink")}
        style={{
          marginLeft: "10px",
          backgroundColor: "pink",
          color: "black",
          width: "60px",
          height: "30px",
          border: "2px solid white",
        }}
      >
        Pink
      </button>
    </div>
  );
}
