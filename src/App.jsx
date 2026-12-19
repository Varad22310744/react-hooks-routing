
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Users from "./pages/Users";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="*" element={
          <div className="page">
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
          </div>
        } />
      </Routes>

      <footer>
        ReactFlow © 2026 | Built with React
      </footer>
    </BrowserRouter>
  );
}

export default App;
