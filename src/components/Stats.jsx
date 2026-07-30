import "./Stats.css";

function Stats() {
  return (
    <section className="stats-section">

      <div className="info-card">
        <div className="icon">🌍</div>
        <h2>50+</h2>
        <p>Countries</p>
      </div>

      <div className="info-card">
        <div className="icon">🧳</div>
        <h2>1000+</h2>
        <p>Tours</p>
      </div>

      <div className="info-card">
        <div className="icon">😊</div>
        <h2>10K+</h2>
        <p>Happy Travelers</p>
      </div>

      <div className="info-card">
        <div className="icon">⭐</div>
        <h2>4.9</h2>
        <p>User Rating</p>
      </div>

    </section>
  );
}

export default Stats;