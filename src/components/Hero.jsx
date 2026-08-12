import heroPhoto from '../assets/hero-headphones.png';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-arch" />
        <span className="hero-dots hero-dots-top" />
        <span className="hero-dots hero-dots-bottom" />
        <span className="hero-wave" />
      </div>
      <div className="hero-text">
        <h1>
          Explore
          <br />
          Data
          <span className="hero-with">with</span>
          Priyanshu
          <br />
          Singh
        </h1>
      </div>
      <img src={heroPhoto} alt="Priyanshu Singh" className="hero-photo" />
    </section>
  );
}
