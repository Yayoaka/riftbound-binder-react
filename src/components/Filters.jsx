function Filters({ search, setSearch, set, setSet, rarity, setRarity, owned, setOwned, onReset }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Rechercher une carte..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={set} onChange={(e) => setSet(e.target.value)}>
        <option value="">Toutes les extensions</option>
        <option value="Origins">Origins</option>
        <option value="Rebellion">Rebellion</option>
      </select>

      <select value={rarity} onChange={(e) => setRarity(e.target.value)}>
        <option value="">Toutes les raretés</option>
        <option value="Common">Common</option>
        <option value="Rare">Rare</option>
        <option value="Epic">Epic</option>
        <option value="Legendary">Legendary</option>
      </select>

      <select value={owned} onChange={(e) => setOwned(e.target.value)}>
        <option value="">Toutes</option>
        <option value="owned">Possédées</option>
        <option value="missing">Manquantes</option>
      </select>

      <button onClick={onReset}>Réinitialiser</button>
    </div>
  );
}

export default Filters;