import DishCard from './DishCard';
import './WeeklySpecials.css';

import greekSalad from '../assets/logo.png';
import bruschetta from '../assets/logo.png';
import lemonDessert from'../assets/logo.png';

export default function WeeklySpecials() {
  return (
    <section className="specials">
      <div className="specials-container">
        {/* HEADER */}
        <div className="specials-header">
          <h2>This week’s specials!</h2>
          <button className="primary-btn">Online Menu</button>
        </div>

        {/* CARDS */}
        <div className="specials-grid">
          <DishCard
            image={greekSalad}
            name="Greek Salad"
            price="$12.99"
            description="The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese."
          />

          <DishCard
            image={bruschetta}
            name="Bruschetta"
            price="$5.99"
            description="Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil."
          />

          <DishCard
            image={lemonDessert}
            name="Lemon Dessert"
            price="$5.00"
            description="This comes straight from grandma’s recipe book, every last ingredient has been sourced and is authentic."
          />
        </div>
      </div>
    </section>
  );
}
