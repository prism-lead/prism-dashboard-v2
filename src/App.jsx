import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Shell from "./components/Shell";
import SegmentMap from "./pages/SegmentMap";
import AudienceROI from "./pages/AudienceROI";
import VectorFingerprints from "./pages/VectorFingerprints";
import IdeologyHeatmap from "./pages/IdeologyHeatmap";
import Profiler from "./pages/Profiler";
import SegmentProfile from "./pages/SegmentProfile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<SegmentMap />} />
          <Route path="roi" element={<AudienceROI />} />
          <Route path="vectors" element={<VectorFingerprints />} />
          <Route path="ideology" element={<IdeologyHeatmap />} />
          <Route path="profiler" element={<Profiler />} />
          <Route path="profile" element={<SegmentProfile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
