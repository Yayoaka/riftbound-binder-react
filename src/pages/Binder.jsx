import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CardGrid from "../components/CardGrid";
import Filters from "../components/Filters";
import Progress from "../components/Progress";

function Binder({ title, cardsData, storageKey }) {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    const savedCards = saved ? JSON.parse(saved) : [];

    return cardsData.map(card => {
      const existing = savedCards.find(c => c.id === card.id);
      return existing
  ? {
      ...card,
      owned: existing.owned ?? false,
      quantity: existing.quantity ?? 0,
    }
  : card;
    });
  });

  const [search, setSearch] = useState("");
  const [set, setSet] = useState("");
  const [rarity, setRarity] = useState("");
  const [owned, setOwned] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cards));
  }, [cards, storageKey]);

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

  const availableSets = [...new Set(cardsData.map(card => card.set))];
  const availableRarities = [...new Set(cardsData.map(card => card.rarity))];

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
      <Link to="/" className="back-link">← Retour aux licences</Link>
      <h1>{title}</h1>
      <Filters
        search={search} setSearch={setSearch}
        set={set} setSet={setSet}
        rarity={rarity} setRarity={setRarity}
        owned={owned} setOwned={setOwned}
        onReset={handleReset}
        availableSets={availableSets}
        availableRarities={availableRarities}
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

export default Binder;