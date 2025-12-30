import { useState } from "react";

export default function Dashboard() {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <h2>Dashboard</h2>

      <p>Current theme: {theme}</p>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Toggle Theme
      </button>
    </div>
  );
}
