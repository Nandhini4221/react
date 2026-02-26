import useTheme from "./light.jsx";

export default function Themes() {

  let { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
          <h1>10.TASK</h1>
      <h1>Theme Switcher</h1>
      <h2>Current: {theme}</h2>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}
