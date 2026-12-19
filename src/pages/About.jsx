
function About() {
  return (
    <div className="page">
      <span className="tag">ABOUT PROJECT</span>

      <h1>About ReactFlow</h1>

      <p>
        ReactFlow is a small React application built to
        understand React Hooks and client-side routing.
      </p>

      <div className="info-grid">
        <div className="info-card">
          <h2>useState</h2>
          <p>
            Manages component state and updates the UI
            whenever state changes.
          </p>
        </div>

        <div className="info-card">
          <h2>useEffect</h2>
          <p>
            Handles side effects such as fetching data
            and updating the document title.
          </p>
        </div>

        <div className="info-card">
          <h2>React Router</h2>
          <p>
            Allows navigation between different pages
            without reloading the entire application.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
