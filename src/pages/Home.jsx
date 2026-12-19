
import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <span className="tag">WELCOME</span>
      <h1>React Hooks & Routing</h1>

      <p>
        Explore a simple React application demonstrating
        component state, side effects and page navigation.
      </p>

      <div className="demo-card">
        <h2>Counter Demo</h2>
        <p>useState Hook</p>

        <div className="counter">{count}</div>

        <div className="counter-buttons">
          <button onClick={() => setCount(count - 1)}>
            Decrease
          </button>

          <button onClick={() => setCount(0)}>
            Reset
          </button>

          <button onClick={() => setCount(count + 1)}>
            Increase
          </button>
        </div>

        <p className="hint">
          The counter updates instantly when you click a button.
        </p>
      </div>
    </div>
  );
}

export default Home;
