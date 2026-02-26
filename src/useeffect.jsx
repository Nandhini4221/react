import { useEffect, useState } from "react";

export default function Effect() {
  let [count, setcount] = useState(0);

  useEffect(() => {
    console.log("change count");
  }, []);

  let [input, setinput] = useState();
  useEffect(() => {
    console.log("change text");
  }, []);

  let [time, settime] = useState(new Date());

  useEffect(() => {
    let interval = setInterval(() => {
      settime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  let [texts, setTexts] = useState("");
  let [Alert, setAlert] = useState();
  let Limit = 100;

  useEffect(() => {
    setAlert(texts.length > Limit);
  }, []);

  let [values, setvalues] = useState();
  useEffect(() => {
    localStorage.setItem("myValue", values);
  }, []);

  let [LoggedIn, setLoggedIn] = useState(false);
  useEffect(() => {
    console.log(LoggedIn ? " logged in" : "logged out");
  }, []);

  let [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.style.backgroundColor = theme === "light" ? "#fff" : "#333";
  }, [theme]);

  
  return (
    <>
      <div>
        <h2>1.Counter</h2>
        <p>Count: {count}</p>
        <button onClick={() => setcount(count + 1)}>Increment</button> <br />
        <button
          onClick={() => setcount(count - 1)}
          style={{ marginTop: "10px" }}
        >
          Decrement
        </button>
      </div>

      <div>
        <h2>2.Input</h2>
        <input
          type="text"
          placeholder="Type something..."
          value={input}
          onChange={(e) => setinput(e.target.value)}
        />
        <p>Current input: {input}</p>
      </div>

      <div>
        <h2>3.Live Clock</h2>
        <p>{time.toLocaleTimeString()}</p>
      </div>

      <h2>6.Character Count</h2>
      <input
        type="text"
        value={texts}
        onChange={(e) => setTexts(e.target.value)}
        placeholder="Type here..."
      />
      <p>
        Characters: {texts.length}/{Limit}
      </p>

      <h2>Task 10: LocalStorage</h2>
      <input
        type="text"
        value={values}
        onChange={(n) => setvalues(n.target.value)}
        placeholder="Type to storage..."
      />
      <p>Stored Value: {values}</p>

      <h2>8.Login Status </h2>
      <button onClick={() => setLoggedIn(!LoggedIn)}>
        {/* {LoggedIn ? "Logout" : "Login"} */}Login
      </button>
      <p>Status: {LoggedIn ? "Logged In" : "Logged Out"}</p>

      <h2>4.Theme Toggle</h2>
      <p>Current theme: {theme}</p>
      <button
        onClick={() =>
          setTheme((color) => (color === "light" ? "dark" : "light"))
        }
      >
        Toggle Theme
      </button>
    </>
  );
}
