import { rarityClass } from "../utils/rarity";

function Card({
  card,
  onToggleOwned,
  onChangeQuantity,
  onToggleFoil,
  onToggleWishlist,
  hasFoilVariant,
  onCardClick,
}) {
  const canBeFoil =
    hasFoilVariant && (card.rarity === "Commune" || card.rarity === "Peu commune");

  return (
    <div className={`card ${rarityClass(card.rarity)}`}>
      <div className={`card-image-wrapper ${!card.owned ? "not-owned" : ""}`}>
        <img
          src={card.image}
          alt={card.name}
          loading="lazy"
          className="card-image"
          onClick={() => onCardClick(card)}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/200x280?text=?";
          }}
        />
        <button
          className={`wishlist-star ${card.wishlist ? "active" : ""}`}
          onClick={() => onToggleWishlist(card.id, !card.wishlist)}
          aria-label="Ajouter à la wishlist"
        >
          ★
        </button>
      </div>

      <h2 className="card-name">{card.name}</h2>
      <p className={`card-rarity-pill ${rarityClass(card.rarity)}`}>{card.rarity}</p>

      <div className="card-actions">
        <label className="owned-toggle">
          <input
            type="checkbox"
            checked={card.owned}
            onChange={(e) => onToggleOwned(card.id, e.target.checked)}
          />
          Possédée
        </label>

        {canBeFoil && (
          <label className="foil-label">
            <input
              type="checkbox"
              checked={card.foil ?? false}
              onChange={(e) => onToggleFoil(card.id, e.target.checked)}
            />
            Foil ✨
          </label>
        )}
      </div>

      <div className="quantity-controls">
        <button onClick={() => onChangeQuantity(card.id, -1)} aria-label="Retirer un exemplaire">−</button>
        <span className="qty-value">{card.quantity}</span>
        <button onClick={() => onChangeQuantity(card.id, 1)} aria-label="Ajouter un exemplaire">+</button>
      </div>
    </div>
  );
}

export default Card;