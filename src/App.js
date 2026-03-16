import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Analyze from "./pages/Analyze";
import Dashboard from "./pages/Dashboard";
import SafeRewrite from "./pages/SafeRewrite";
import EmotionBehaviour from "./pages/EmotionBehaviour";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/saferewrite" element={<SafeRewrite />} />
        <Route path="/emotion" element={<EmotionBehaviour />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;