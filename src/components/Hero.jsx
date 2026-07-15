function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <div className="hero-content">

          <h1>Welcome to Prime Video</h1>

          <p>
            Join Prime to watch the latest movies, TV shows and
            award-winning Amazon Originals.
          </p>

          <button className="hero-btn">
            Prime Video Member? Sign In
          </button>

          <button className="hero-btn second">
            Start your free trial
          </button>

          <p className="hero-note">
            Membership renews at USD 5.99/month. Cancel anytime.
          </p>

        </div>

      </div>

      <div className="hero-image">

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4dqGXwC4WdQFSfH6Fe7nNf5uqOCnOz0SyvPY6LTddRUNDoYQkM0anopz&s=10"
          alt="Prime Video"
        />

      </div>

    </section>
  );
}

export default Hero;