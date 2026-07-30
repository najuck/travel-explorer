import "./PackageCard.css";

function PackageCard({ travel }) {
  return (
    <div className="card">

      <div className="card-image">
        <img src={travel.image} alt={travel.country} />

        <span className="badge">⭐ Best Seller</span>
      </div>

      <div className="card-content">

        <h2>{travel.country}</h2>

        <div className="card-info">
          <span>📍 {travel.city}</span>
          <span>⭐ {travel.rating}</span>
        </div>

        <p className="duration">🗓️ {travel.duration}</p>

        <p className="description">
          {travel.description}
        </p>

        <div className="price-section">
          <h3>{travel.price}</h3>

          <button>Book Now →</button>
        </div>

      </div>

    </div>
  );
}

export default PackageCard;