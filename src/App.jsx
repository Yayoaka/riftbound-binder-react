import { useState, useEffect } from "react";
import CardGrid from "./components/CardGrid";
import Filters from "./components/Filters";
import cardsData from "./data/cards.json";
import Progress from "./components/Progress";

function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("riftbound-collection");
    return saved ? JSON.parse(saved) : cardsData;
  });

  const [search, setSearch] = useState("");
  const [set, setSet] = useState("");
  const [rarity, setRarity] = useState("");
  const [owned, setOwned] = useState("");

  useEffect(() => {
    localStorage.setItem("riftbound-collection", JSON.stringify(cards));
  }, [cards]);

  function toggleOwned(id, isOwned) {
    setCards(prevCards =>
      prevCards.map(card => {
        if (card.id !== id) return card;

        let quantity = card.quantity;
        if (isOwned && quantity === 0) quantity = 1;
        if (!isOwned) quantity = 0;

        return { ...card, owned: isOwned, quantity };
      })
    );
  }

  function changeQuantity(id, delta) {
    setCards(prevCards =>
      prevCards.map(card => {
        if (card.id !== id) return card;

        const quantity = Math.max(0, card.quantity + delta);
        return { ...card, quantity, owned: quantity > 0 };
      })
    );
  }

  const filteredCards = cards.filter(card => {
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
        search={search} setSearch={setSearch}
        set={set} setSet={setSet}
        rarity={rarity} setRarity={setRarity}
        owned={owned} setOwned={setOwned}
        onReset={handleReset}
      />
      <Progress cards={cards} />
      <CardGrid
        cards={filteredCards}
        onToggleOwned={toggleOwned}
        onChangeQuantity={changeQuantity}
      />
    </div>
  );
}

export default App;