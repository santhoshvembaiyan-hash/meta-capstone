import './DishCard.css';

export default function DishCard({ image, name, price, description }) {
  return (
    <article className="dish-card">
      <img src={image} alt={name} className="dish-image" />

      <div className="dish-content">
        <div className="dish-header">
          <h3>{name}</h3>
          <span className="dish-price">{price}</span>
        </div>

        <p className="dish-description">{description}</p>

        <button className="dish-order">
          Order a delivery 🚴‍♂️
        </button>
      </div>
    </article>
  );
}
