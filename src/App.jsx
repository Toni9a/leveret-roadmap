import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LeveretRoadmap from "./leveret_roadmap.jsx";
import FeaturesGallery from "./FeaturesGallery.jsx";
import ComingNext from "./ComingNext.jsx";

function RoadmapWithNav() {
  const navigate = useNavigate();
  return (
    <div style={{ position: "relative" }}>
      <LeveretRoadmap />
      <div style={{ position: "fixed", bottom: "32px", right: "32px", zIndex: 999, display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
        <button onClick={() => navigate("/coming-next")} style={navBtn("#9B6DD4", "rgba(155,109,212,0.35)")}>
          Coming Next →
        </button>
        <button onClick={() => navigate("/features")} style={navBtn("#4EB8A0", "rgba(78,184,160,0.35)")}>
          View Features →
        </button>
      </div>
    </div>
  );
}

function navBtn(color, shadow) {
  return {
    background: color, color: "#0d0f14", border: "none",
    borderRadius: "99px", padding: "11px 20px",
    fontSize: "12px", fontWeight: "700", fontFamily: "'Courier New', monospace",
    letterSpacing: "0.08em", cursor: "pointer",
    boxShadow: `0 4px 20px ${shadow}`,
  };
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoadmapWithNav />} />
        <Route path="/features" element={<FeaturesGallery />} />
        <Route path="/coming-next" element={<ComingNext />} />
      </Routes>
    </BrowserRouter>
  );
}
