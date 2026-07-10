import CardGrid from "./components/CardGrid";
import cardsData from "./data/cards.json";

function App() {
  return (
    <div>
      <h1>Mon Riftbound Binder</h1>
      <CardGrid cards={cardsData} />
    </div>
  );
}

export default App;