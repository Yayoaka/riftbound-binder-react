import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Binder from "./pages/Binder";
import ProtectedRoute from "./components/ProtectedRoute";
import riftboundOrigine from "./data/riftbound-cards-origine.json";
import riftboundArmesSpirituelles from "./data/riftbound-cards-armes_spirituelles.json";
import riftboundDechainement from "./data/riftbound-cards-dechainement.json";
import riftboundVendetta from "./data/riftbound-cards-vendetta.json";
import soloLevelingSet1 from "./data/solo-leveling-cards-set1.json";
import soloLevelingSet2 from "./data/solo-leveling-cards-set2.json";

const riftboundCards = [
  ...riftboundOrigine,
  ...riftboundArmesSpirituelles,
  ...riftboundDechainement,
  ...riftboundVendetta,
];
const soloLevelingCards = [
  ...soloLevelingSet1,
  ...soloLevelingSet2,
];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/riftbound"
          element={
            <ProtectedRoute>
              <Binder title="Riftbound Binder" cardsData={riftboundCards} storageKey="riftbound-collection" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/solo-leveling"
          element={
            <ProtectedRoute>
              <Binder title="Solo Leveling Binder" cardsData={soloLevelingCards} storageKey="solo-leveling-collection" />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;