function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          WELCOME TO KHARIDO
        </span>

        <h1>
          Everything You Need,
          <br />
          All in One Place.
        </h1>

        <p>
          Discover amazing products at amazing prices.
          Shop your favourite categories with Kharido.
        </p>

        <button className="hero-btn">
          Shop Now →
        </button>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000"
          alt="Shopping collection"
        />

      </div>

    </section>
  );
}

export default Hero;