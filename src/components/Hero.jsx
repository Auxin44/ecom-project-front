import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          Shop the Latest
          <span> Premium Products</span>
        </h1>

        <p>
          Discover quality electronics, gadgets, fashion and more at the
          best prices with secure payments and fast delivery.
        </p>

        <Link to="/products">
          <button className="hero-btn">
            Shop Now
          </button>
        </Link>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=700"
          alt="shopping"
        />

      </div>

    </section>
  );
}

export default Hero;