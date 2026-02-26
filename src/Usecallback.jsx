// import React, { useState, useMemo, useCallback } from "react";

// export default function Callback() {
//   const [color, setColor] = useState("blue");

//   let boxStyle = useMemo(() => {
//     return {
//       width: "200px",
//       height: "200px",
//       backgroundColor: color === "blue" ? "skyblue" : "pink",
//       margin: "20px auto",
//       transition: "0.3s",
//     };
//   }, [color]);

//   let blue = useCallback(() => {
//     setColor("blue");
//   }, []);

//   let pink = useCallback(() => {
//     setColor("pink");
//   }, []);

//   return (
//     <div style={{ textAlign: "center" }}>
//       <div style={boxStyle}></div>
//       <button onClick={() => setColor("blue")} style={{backgroundColor:"skyblue",color:"black",width:"60px",height:"30px",border:"2px solid white"}}>Blue</button>
//       <button onClick={() => setColor("pink")} style={{ marginLeft: "10px",backgroundColor:"pink",color:"black",width:"60px",height:"30px",border:"2px solid white"}}>
//         Pink
//       </button>
//     </div>
//   );
// }

import React, { useState, useMemo, useCallback } from "react";

export default function Callback() {
  const [color, setColor] = useState("blue");

  let boxStyle = useMemo(() => {
    return {
      width: "200px",
      height: "200px",
      backgroundColor: color === "blue" ? "skyblue" : "pink",
      margin: "20px auto",
      borderRadius: "12px",
      transition: "0.3s ease",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    };
  }, [color]);

  let blue = useCallback(() => {
    setColor("blue");
  }, []);

  let pink = useCallback(() => {
    setColor("pink");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        textAlign: "center",
        backgroundColor: color === "blue" ? "#dff6ff" : "#ffe4ec",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "0.4s ease",
      }}
    >

      <div style={boxStyle}></div>


      <div>
        <button
          onClick={blue}
          style={{
            backgroundColor: "skyblue",
            color: "black",
            width: "80px",
            height: "35px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Blue
        </button>

        <button
          onClick={pink}
          style={{
            marginLeft: "12px",
            backgroundColor: "pink",
            color: "black",
            width: "80px",
            height: "35px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Pink
        </button>
      </div>
    </div>
  );
}
