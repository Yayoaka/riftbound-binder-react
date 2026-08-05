function Filters({
  search, setSearch,
  set, setSet,
  rarity, setRarity,
  owned, setOwned,
  onReset,
  availableSets,
  availableRarities
}) {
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
        {availableSets.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select value={rarity} onChange={(e) => setRarity(e.target.value)}>
        <option value="">Toutes les raretés</option>
        {availableRarities.map(r => (
          <option key={r} value={r}>{r}</option>
        ))}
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