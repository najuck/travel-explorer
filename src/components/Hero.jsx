import hero from "../assets/images/hero1.jpeg";
import "./Hero.css";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="overlay">

        <span className="hero-tag">
          ✈ Explore the World
        </span>

        <h1>
          Discover Your <br />
          Dream Destination
        </h1>

        <p>
          Discover breathtaking destinations, hidden gems and unforgettable
          adventures around the world at amazing prices.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Explore Packages
          </button>

          <button className="secondary-btn">
            ▶ Watch Video
          </button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search country, city or place..."
          />

          <button>
            🔍 Search
          </button>
        </div>
        
      </div>
    </section>
  );
}

export default Hero;