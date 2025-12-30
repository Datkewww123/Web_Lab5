import Tabs from "../components/Tabs";

function TabsDemo() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Tabs Demo (Part 3.1)</h2>

      <Tabs defaultIndex={0}>
        <Tabs.List>
          <Tabs.Tab index={0}>React</Tabs.Tab>
          <Tabs.Tab index={1}>Redux</Tabs.Tab>
        </Tabs.List>

        <div style={{ margin: "12px 0" }} />

        <Tabs.Panel index={0}>
          <p>React is a UI library for building interfaces.</p>
        </Tabs.Panel>

        <Tabs.Panel index={1}>
          <p>Redux is a predictable state container.</p>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}

export default TabsDemo;