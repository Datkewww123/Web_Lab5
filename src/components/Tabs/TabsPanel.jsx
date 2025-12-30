import { useTabs } from "./TabsContext";

function TabsPanel({ index, children }) {
  const { activeTabIndex } = useTabs();

  if (activeTabIndex !== index) return null;

  return <div className="tab-panel">{children}</div>;
}

export default TabsPanel;
