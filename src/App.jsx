// App.jsx
import { useState } from "react";
import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

function App() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="app-container">
      <button className="crash-btn" onClick={() => setCrash(true)}>
        Crash Component
      </button>

      <ErrorBoundary onReset={() => setCrash(false)}>
        <BuggyComponent crash={crash} />
      </ErrorBoundary>
    </div>
  );
}

export default App;
