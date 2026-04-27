import { Link } from "react-router-dom";

function CountryCard({ country }) {
  const { name, flags, population, region, capital, cca3 } = country;

  return (
    <Link to={`/country/${cca3}`} className="card">
      
      <div className="card__image-wrapper">
        <img
          src={flags.svg}
          alt={name.common}
          className="card__flag"
        />

        <div className="card__overlay">
          <span>View Details</span>
        </div>
      </div>

      <div className="card__body">
        <h3 className="card__name">{name.common}</h3>

        <div className="card__info">
          <p><strong>Population:</strong> {population.toLocaleString()}</p>
          <p><strong>Region:</strong> {region}</p>
          <p><strong>Capital:</strong> {capital?.[0] ?? "N/A"}</p>
        </div>
      </div>

    </Link>
  );
}

export default CountryCard;