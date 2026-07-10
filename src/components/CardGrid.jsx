import Card from "./Card";

function CardGrid({ cards, onToggleOwned, onChangeQuantity }) {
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
        />
      ))}
    </main>
  );
}

export default CardGrid;