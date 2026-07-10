import { useState } from "react";
import CardGrid from "./components/CardGrid";
import Filters from "./components/Filters";
import cardsData from "./data/cards.json";

function App() {
  const [search, setSearch] = useState("");
  const [set, setSet] = useState("");
  const [rarity, setRarity] = useState("");
  const [owned, setOwned] = useState("");

  const filteredCards = cardsData.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(search.toLowerCase());
    const matchesSet = set === "" || card.set === set;
    const matchesRarity = rarity === "" || card.rarity === rarity;

    const matchesOwned =
      owned === "" ||
      (owned === "owned" && card.owned) ||
      (owned === "missing" && !card.owned);

    return matchesSearch && matchesSet && matchesRarity && matchesOwned;
  });

  function handleReset() {
    setSearch("");
    setSet("");
    setRarity("");
    setOwned("");
  }

  return (
    <div>
      <h1>Mon Riftbound Binder</h1>
      <Filters
        search={search}
        setSearch={setSearch}
        set={set}
        setSet={setSet}
        rarity={rarity}
        setRarity={setRarity}
        owned={owned}
        setOwned={setOwned}
        onReset={handleReset}
      />
      <CardGrid cards={filteredCards} />
    </div>
  );
}

export default App;