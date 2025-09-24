import React from "react";
import ClassComponentExample from "./ClassComponentExample";
import FunctionalComponentExample from "./FunctionalComponentExample";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Demo Props, State, dan Lifecycle</h1>
      <ClassComponentExample
        title="Ini Class Component"
        subtitle="Belajar React Props & State"
        color="green"
      />
      <FunctionalComponentExample
        title="Ini Functional Component"
        subtitle="Belajar React Hooks"
        color="blue"
      />
    </div>
  );
}

export default App;
