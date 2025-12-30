import { useState } from "react";
import { TabsContext } from "./TabsContext";

function Tabs({ defaultIndex = 0, children }) {
  const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex);

  return (
    <TabsContext.Provider value={{ activeTabIndex, setActiveTabIndex }}>
      {children}
    </TabsContext.Provider>
  );
}

export default Tabs;
