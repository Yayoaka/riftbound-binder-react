function Filters({
  search, setSearch,
  set, setSet,
  rarity, setRarity,
  owned, setOwned,
  type, setType,
  domain, setDomain,
  onReset,
  availableSets,
  availableRarities,
  availableTypes,
  availableDomains,
}) {
  return (
    <div className="filters">
      <input
        type="text"
        className="search-input"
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

      {availableTypes && availableTypes.length > 0 && (
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Tous les types</option>
          {availableTypes.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      )}

      {availableDomains && availableDomains.length > 0 && (
        <select value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="">Tous les domaines</option>
          {availableDomains.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      )}

      <select value={owned} onChange={(e) => setOwned(e.target.value)}>
        <option value="">Toutes</option>
        <option value="owned">Possédées</option>
        <option value="missing">Manquantes</option>
        <option value="wishlist">Souhaitées ⭐</option>
      </select>

      <button className="filters-reset" onClick={onReset}>Réinitialiser</button>
    </div>
  );
}

export default Filters;