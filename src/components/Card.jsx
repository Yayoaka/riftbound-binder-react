function Card({ card }) {
  return (
    <div className="card">
      <img src={card.image} alt={card.name} />
      <h2 className="card-name">{card.name}</h2>
      <p className="card-rarity">{card.rarity}</p>
      <label>
        <input type="checkbox" checked={card.owned} readOnly />
        Possédée
      </label>
    </div>
  );
}

export default Card;