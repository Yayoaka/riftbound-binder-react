import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Binder from "./pages/Binder";
import riftboundCards from "./data/riftbound-cards-origine.json";
import soloLevelingCards from "./data/solo-leveling-cards-set1.json";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/riftbound"
          element={<Binder title="Riftbound Binder" cardsData={riftboundCards} storageKey="riftbound-collection" />}
        />
        <Route
          path="/solo-leveling"
          element={<Binder title="Solo Leveling Binder" cardsData={soloLevelingCards} storageKey="solo-leveling-collection" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;