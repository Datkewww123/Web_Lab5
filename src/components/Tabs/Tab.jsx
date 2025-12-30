import { useTabs } from "./TabsContext";

function Tab({ index, children }) {
  const { activeTabIndex, setActiveTabIndex } = useTabs();

  const isActive = activeTabIndex === index;

  return (
    <button
      className={isActive ? "tab active" : "tab"}
      onClick={() => setActiveTabIndex(index)}
    >
      {children}
    </button>
  );
}

export default Tab;
