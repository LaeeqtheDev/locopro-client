import React from "react";
import { Link } from "react-router-dom";
import { MdLocationPin } from "react-icons/md";
import Heart from "../Heart/Heart";
import { formatPrice } from "../../utils/price";
import "./PropertyCard.css";

const count = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : null);

const PropertyCard = ({ card }) => {
  const f = card.facilities || {};
  const facts = [
    count(f.bedrooms, "bed", "beds"),
    count(f.bathrooms, "bath", "baths"),
    count(f.parkings, "parking space", "parking spaces"),
  ].filter(Boolean);

  return (
    <article className="r-card">
      <Link to={`/properties/${card.id}`} className="r-link">
        <div className="r-photo">
          <img src={card.image} alt={card.title} width="960" height="720" loading="lazy" decoding="async" />
        </div>
        <div className="r-body">
          <span className="r-price">{formatPrice(card.price)}</span>
          <h3 className="r-title">{card.title}</h3>
          <span className="r-place">
            <MdLocationPin size={18} aria-hidden="true" />
            {[card.address, card.city].filter(Boolean).join(", ")}
          </span>
          {facts.length > 0 && (
            <ul className="r-facts">
              {facts.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
        </div>
      </Link>
      <div className="r-heart">
        <Heart id={card?.id} />
      </div>
    </article>
  );
};

export default PropertyCard;
