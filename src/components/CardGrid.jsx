import Card from "./Card";

function CardGrid({ cards, onToggleOwned, onChangeQuantity, onToggleFoil, hasFoilVariant, onCardClick }) {
  if (cards.length === 0) {
    return <p>Aucune carte trouvée.</p>;
  }

  return (
    <main className="card-grid">
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          onToggleOwned={onToggleOwned}
          onChangeQuantity={onChangeQuantity}
          onToggleFoil={onToggleFoil}
          hasFoilVariant={hasFoilVariant}
          onCardClick={onCardClick}
        />
      ))}
    </main>
  );
}

export default CardGrid;