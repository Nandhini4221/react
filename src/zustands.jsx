
import React from "react";
import {
  useCounterStore,
  useThemeStore,
  useUserStore,
} from "./Store/usezustand";

function CounterA() {
  const { count, increase, decrease, reset } = useCounterStore();

  return (
    <div>
      <h2>Counter A: {count}</h2>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}



function Header() {
  const { name, email } = useUserStore();

  return (
    <div>
      <h3>User Info</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useThemeStore();
  const setUser = useUserStore((state) => state.setUser);

  const bgColor = theme === "light" ? "#ffffff" : "#333333";
  const textColor = theme === "light" ? "#000000" : "#ffffff";

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>Zustand Practice</h1>

      
      <button onClick={toggleTheme}>
        Toggle Theme ({theme})
      </button>

      <hr />

      <CounterA />

      <hr />


      <button
        onClick={() =>
          setUser({
            name: "Nandhu",
            email: "nandhu@gmail.com",
          })
        }
      >
        Set User
      </button>

      <Header />
    </div>
  );
}