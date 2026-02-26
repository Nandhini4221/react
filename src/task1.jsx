import { useEffect, useState } from "react";
import Useeffect from "./layouteffect";

export default function Task1(props) {
  let [time, settime] = useState(new Date());
  useEffect(() => {
    let interval = setInterval(() => {
      settime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  let [timer, setTimer] = useState(10);
  let [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    if (timer === 0) {
      setLoggedOut(true);
      return;
    }

    let timers = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timers);
  }, [timer]);

  let [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.style.backgroundColor = theme === "light" ? "#fff" : "#333";
    document.body.style.color = theme === "dark" ? "#fff" : "#242222";
  }, [theme]);

  let [text, setText] = useState("");

  let [Online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    let handleOnline = () => setOnline(true);
    let handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
      console.log(props.name)
      // console.log(props.course)


  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h2>1.Live Clock</h2>
        <p>{time.toLocaleTimeString()}</p>
      </div>
      <hr />
      <br />

      <div style={{ textAlign: "center" }}>
        <h2>2.Auto Logout Timer</h2>
        {loggedOut ? <h2> Logged Out</h2> : <h2> Auto logout in: {timer}s</h2>}
      </div>
      <hr />
      <br />
      <div style={{ textAlign: "center" }}>
        <h2>5.Theme</h2>
        <button
          onClick={() =>
            setTheme((color) => (color === "light" ? "dark" : "light"))
          }
        >
          Theme
        </button>
      </div>
      <hr />
      <br />
      <div style={{ textAlign: "center" }}>
        <h2>7.Character Counter</h2>
        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p>Characters typed: {text.length}</p>
      </div>
      <hr />
      <br />
      <div style={{ textAlign: "center" }}>
        <h2>10.Online Offline</h2>
        <h2>
          Status:{" "}
          <span style={{ color: Online ? "green" : "red" }}>
            {Online ? "Online " : "Offline "}
          </span>
        </h2>
      </div>
    </>
  );
}
