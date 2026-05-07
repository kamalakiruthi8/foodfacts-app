import { useState } from "react";
import FoodList from "../components/FoodList";

function HomePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);

      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          query
        )}&search_simple=1&action=process&json=1`
      );

      const data = await res.json();

      const filtered = data.products
        .filter((p) => p.product_name)
        .slice(0, 20); // limit results for speed

      setResults(filtered);
    } catch (err) {
      console.log("Search error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>FoodFacts 🍎</h1>

      {/* Search Input */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={query}
          placeholder="Search food (e.g. banana, milk)"
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading results...</p>}

      {/* No results state */}
      {!loading && results.length === 0 && (
        <p>Search for a food to get started 🍔</p>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <FoodList products={results} />
      )}
    </div>
  );
}

export default HomePage;