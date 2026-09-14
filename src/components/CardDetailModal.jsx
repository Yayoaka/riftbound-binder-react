import { rarityClass } from "../utils/rarity";

function CardDetailModal({ card, onClose }) {
  if (!card) return null;

  const domains = card.domains ?? [];
  const colors = card.colors ?? [];
  const subtypes = card.subtypes ?? [];
  const keywords = card.keywords ?? [];
  const powerCost = card.cost?.power ?? [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-body">
          <img
            src={card.image}
            alt={card.name}
            className="modal-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/300x420?text=?";
            }}
          />

          <div className="modal-info">
            <h2>{card.name}</h2>
            {card.collectorNumber && (
              <p className="modal-subtitle">
                {card.set} — {card.collectorNumber}
              </p>
            )}

            <div className="modal-tags">
              <span className={`tag rarity-pill ${rarityClass(card.rarity)}`}>{card.rarity}</span>
              {card.type && <span className="tag">{card.type}</span>}
              {card.variant && card.variant !== "Standard" && (
                <span className="tag">{card.variant}</span>
              )}
            </div>

            {(domains.length > 0 || colors.length > 0) && (
              <p>
                {domains.length > 0 && <><strong>Domaine :</strong> {domains.join(", ")} </>}
                {colors.length > 0 && <><strong>Couleur :</strong> {colors.join(", ")}</>}
              </p>
            )}

            {subtypes.length > 0 && (
              <p><strong>Sous-types :</strong> {subtypes.join(", ")}</p>
            )}

            {card.cost && (
              <p>
                <strong>Coût :</strong> {card.cost.energy} énergie
                {powerCost.length > 0 && ` (${powerCost.join(", ")})`}
              </p>
            )}

            {card.might !== null && card.might !== undefined && (
              <p><strong>Force :</strong> {card.might}</p>
            )}

            {keywords.length > 0 && (
              <p><strong>Mots-clés :</strong> {keywords.join(", ")}</p>
            )}

            {card.effect && (
              <div className="modal-effect">
                <strong>Effet :</strong>
                <p>{card.effect}</p>
              </div>
            )}

            {card.artist && (
              <p className="modal-artist">Illustré par {card.artist}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardDetailModal;