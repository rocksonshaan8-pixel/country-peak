import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  // FIXED FETCH
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,cca3")
      .then(res => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error("Invalid data");

        setCountries(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setCountries([]);
        setFiltered([]);
        setLoading(false);
      });
  }, []);

  // SAFE FILTER
  useEffect(() => {
    if (!Array.isArray(countries)) return;

    const result = countries.filter(c =>
      c.name.common.toLowerCase().includes(query.toLowerCase())
    );

    setFiltered(result);
  }, [query, countries]);

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {loading && <p className="status">Loading...</p>}

      {!loading && filtered.length === 0 && (
        <p className="status">No results</p>
      )}

      <div className="grid">
        {Array.isArray(filtered) &&
          filtered.slice(0, 30).map((c) => (
            <Link to={`/country/${c.name.common}`} key={c.cca3} className="card">
              <img src={c.flags.png} alt="" />
              <h3>{c.name.common}</h3>
            </Link>
          ))}
      </div>
    </div>
  );
}

export default Home;