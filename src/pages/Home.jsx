import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";
import "../styles/App.css";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (!query) {
      setCountries([]);
      return;
    }

    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        );

        if (!res.ok) throw new Error("No countries found");

        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError(err.message);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [query]);

  // 🔴 critical: derived state (filter + sort)
  const displayed = [...countries]
    .filter((c) => region === "All" || c.region === region)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <div className="home">
      <input
        className="search-bar"
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <h2 className="home-title">
        Search any country. Fast. Clean. No clutter.
      </h2>

      {/* ✅ Filter + Sort */}
      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && <p className="page-status">Loading...</p>}
      {error && <p className="page-status page-status--error">{error}</p>}

      <div className="country-grid">
        {displayed.map((c) => (
          <CountryCard key={c.cca3} country={c} />
        ))}
      </div>
    </div>
  );
}

export default Home;