import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CardGrid from "../components/CardGrid";
import Filters from "../components/Filters";
import Progress from "../components/Progress";
import ScrollToTop from "../components/ScrollToTop";
import CardDetailModal from "../components/CardDetailModal";
import { supabase } from "../supabaseClient";
import { useAuth } from "../context/useAuth";

const RARITY_ORDER = ["Commune", "Peu commune", "Rare", "Épique", "Showcase"];

function Binder({ title, cardsData, storageKey, hasFoilVariant = false }) {
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);

  const [search, setSearch] = useState("");
  const [set, setSet] = useState("");
  const [rarity, setRarity] = useState("");
  const [owned, setOwned] = useState("");
  const [type, setType] = useState("");
  const [domain, setDomain] = useState("");
  const [visibleCount, setVisibleCount] = useState(60);

  useEffect(() => {
    if (!user) return;

    async function loadCollection() {
      const { data } = await supabase
        .from("collections")
        .select("cards")
        .eq("user_id", user.id)
        .eq("storage_key", storageKey)
        .maybeSingle();

      let baseCards = [];

      if (data) {
        baseCards = data.cards;
      } else {
        const oldLocal = localStorage.getItem(storageKey);
        baseCards = oldLocal ? JSON.parse(oldLocal) : [];
      }

      const merged = cardsData.map(card => {
        const existing = baseCards.find(c => c.id === card.id);
        return existing
          ? {
              ...card,
              owned: existing.owned,
              quantity: existing.quantity,
              foil: existing.foil ?? false,
              wishlist: existing.wishlist ?? false,
            }
          : { ...card, foil: card.foil ?? false, wishlist: card.wishlist ?? false };
      });

      setCards(merged);
      setLoading(false);

      await supabase.from("collections").upsert(
        { user_id: user.id, storage_key: storageKey, cards: merged },
        { onConflict: "user_id,storage_key" }
      );
    }

    loadCollection();
  }, [user, storageKey, cardsData]);

  const filterKey = `${search}|${set}|${rarity}|${owned}|${type}|${domain}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);

  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setVisibleCount(60);
  }

  async function saveToSupabase(updatedCards) {
    await supabase.from("collections").upsert(
      { user_id: user.id, storage_key: storageKey, cards: updatedCards },
      { onConflict: "user_id,storage_key" }
    );
  }

  function toggleOwned(id, isOwned) {
    setCards(prevCards => {
      const updated = prevCards.map(card => {
        if (card.id !== id) return card;

        let quantity = card.quantity;
        if (isOwned && quantity === 0) quantity = 1;
        if (!isOwned) quantity = 0;

        return { ...card, owned: isOwned, quantity };
      });

      saveToSupabase(updated);
      return updated;
    });
  }

  function changeQuantity(id, delta) {
    setCards(prevCards => {
      const updated = prevCards.map(card => {
        if (card.id !== id) return card;

        const quantity = Math.max(0, card.quantity + delta);
        return { ...card, quantity, owned: quantity > 0 };
      });

      saveToSupabase(updated);
      return updated;
    });
  }

  function toggleFoil(id, isFoil) {
    setCards(prevCards => {
      const updated = prevCards.map(card => {
        if (card.id !== id) return card;
        return { ...card, foil: isFoil };
      });

      saveToSupabase(updated);
      return updated;
    });
  }

  function toggleWishlist(id, isWishlist) {
    setCards(prevCards => {
      const updated = prevCards.map(card => {
        if (card.id !== id) return card;
        return { ...card, wishlist: isWishlist };
      });

      saveToSupabase(updated);
      return updated;
    });
  }

  const availableSets = [...new Set(cardsData.map(card => card.set))];

  const availableRarities = [...new Set(cardsData.map(card => card.rarity))].sort(
    (a, b) => RARITY_ORDER.indexOf(a) - RARITY_ORDER.indexOf(b)
  );

  const availableTypes = [...new Set(cardsData.map(card => card.type).filter(Boolean))];

  const availableDomains = [
    ...new Set(cardsData.flatMap(card => card.domains ?? [])),
  ];

  const filteredCards = cards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(search.toLowerCase());
    const matchesSet = set === "" || card.set === set;
    const matchesRarity = rarity === "" || card.rarity === rarity;
    const matchesType = type === "" || card.type === type;
    const matchesDomain = domain === "" || (card.domains ?? []).includes(domain);

    const matchesOwned =
      owned === "" ||
      (owned === "owned" && card.owned) ||
      (owned === "missing" && !card.owned) ||
      (owned === "wishlist" && card.wishlist);

    return (
      matchesSearch &&
      matchesSet &&
      matchesRarity &&
      matchesOwned &&
      matchesType &&
      matchesDomain
    );
  });

  const cardsToShow = filteredCards.slice(0, visibleCount);

  function handleReset() {
    setSearch("");
    setSet("");
    setRarity("");
    setOwned("");
    setType("");
    setDomain("");
  }

  if (loading) {
    return <p className="loading-screen">Chargement de ta collection...</p>;
  }

  return (
    <div className="binder-page">
      <div className="binder-header">
        <Link to="/" className="back-link">← Retour aux licences</Link>
        <h1>{title}</h1>
      </div>

      <div className="binder-toolbar">
        <Filters
          search={search} setSearch={setSearch}
          set={set} setSet={setSet}
          rarity={rarity} setRarity={setRarity}
          owned={owned} setOwned={setOwned}
          type={type} setType={setType}
          domain={domain} setDomain={setDomain}
          onReset={handleReset}
          availableSets={availableSets}
          availableRarities={availableRarities}
          availableTypes={availableTypes}
          availableDomains={availableDomains}
        />
        <Progress cards={cards} />
      </div>

      <CardGrid
        cards={cardsToShow}
        onToggleOwned={toggleOwned}
        onChangeQuantity={changeQuantity}
        onToggleFoil={toggleFoil}
        onToggleWishlist={toggleWishlist}
        hasFoilVariant={hasFoilVariant}
        onCardClick={setSelectedCard}
      />

      {visibleCount < filteredCards.length && (
        <button
          className="load-more-button"
          onClick={() => setVisibleCount(v => v + 60)}
        >
          Charger plus ({filteredCards.length - visibleCount} restantes)
        </button>
      )}

      <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />

      <ScrollToTop />
    </div>
  );
}

export default Binder;