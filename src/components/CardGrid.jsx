import Card from "./Card";

function CardGrid({ cards }) {
  if (cards.length === 0) {
    return <p>Aucune carte trouvée.</p>;
  }

  return (
    <main className="card-grid">
      {cards.map(card => (
        <Card key={card.id} card={card} />
      ))}
    </main>
  );
}

export default CardGrid;