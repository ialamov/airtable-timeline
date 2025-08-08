import React from "react";
import ReactDOM from "react-dom/client";
import { Timeline } from "./components/Timeline";
import timelineItems from "./data/timeLineItems";

function App() {
  return <Timeline items={timelineItems} width={1200} />;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);