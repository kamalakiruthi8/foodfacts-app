import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FoodList from "./components/FoodList";

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    if (!query) return;

    try {
      setLoading(true);

      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          query
        )}&search_simple=1&action=process&json=1`
      );
// testing PR setup
      const data = await res.json();

      const filteredProducts = data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ""
      );

      setResults(filteredProducts);
    } catch (error) {
      console.error("Error fetching data:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>FoodFacts 🍎</h1>

      <SearchBar onSearch={handleSearch} />

      {/* Loading state */}
      {loading && <p>Loading food data...</p>}

      {/* Empty state (before search) */}
      {!loading && results.length === 0 && (
        <p>Search for a food like "banana", "milk", or "bread" 🍞</p>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <FoodList products={results} />
      )}
    </div>
  );
}

export default App;