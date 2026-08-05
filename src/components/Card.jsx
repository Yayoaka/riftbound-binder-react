function Card({ card, onToggleOwned, onChangeQuantity }) {
  return (
    <div className="card">
      <img
        src={card.image}
        alt={card.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/200x280?text=?";
        }}
      />
      <h2 className="card-name">{card.name}</h2>
      <p className="card-rarity">{card.rarity}</p>
      <label>
        <input
          type="checkbox"
          checked={card.owned}
          onChange={(e) => onToggleOwned(card.id, e.target.checked)}
        />
        Possédée
      </label>
      <div className="quantity-controls">
        <button onClick={() => onChangeQuantity(card.id, -1)}>-</button>
        <span className="qty-value">{card.quantity}</span>
        <button onClick={() => onChangeQuantity(card.id, 1)}>+</button>
      </div>
    </div>
  );
}

export default Card;