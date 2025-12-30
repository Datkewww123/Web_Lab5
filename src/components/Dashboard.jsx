import { useState, useCallback } from "react";
import LargeList from "./LargeList";

export default function Dashboard({ items }) {
  const [theme, setTheme] = useState("light");

  const handleDelete = useCallback((id) => {
    console.log("Delete item", id);
  }, []);

  return (
    <div>
      <button onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }>
        Toggle Theme
      </button>

      <LargeList
        items={items}
        onDelete={handleDelete}
      />
    </div>
  );
}
