import './Main.css';
import heroImage from '../assets/logo.png';
import WeeklySpecials from './WeeklySpecials';

export default function Main() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family owned Mediterranean restaurant,
              focused on traditional recipes served with a modern twist.
            </p>
            <button className="primary-btn">Reserve a Table</button>
          </div>

          <div className="hero-image">
            <img src={heroImage} alt="Little Lemon food" />
          </div>
        </div>
      </section>

      {/* WEEKLY SPECIALS */}
      <WeeklySpecials />
    </main>
  );
}
