function Progress({ cards }) {
  const total = cards.length;
  const owned = cards.filter(card => card.owned).length;
  const percentage = total === 0 ? 0 : Math.round((owned / total) * 100);

  return (
    <div className="progress-container">
      <p>{owned} / {total} cartes — {percentage}%</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

export default Progress;