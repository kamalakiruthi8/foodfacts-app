import { useReducer, useState } from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import SavedPage from "./pages/SavedPage";
import NavBar from "./components/NavBar";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      if (state.find((p) => p.code === action.product.code)) return state;
      return [...state, action.product];

    case "REMOVE":
      return state.filter((p) => p.code !== action.code);

    default:
      return state;
  }
}

function FloatingFood() {
  const foods = ["🍔", "🍕", "🍟", "🍩", "🍓", "🍎", "🥗", "🍉"];

  return (
    <div className="floating-container">
      {foods.map((f, i) => (
        <span key={i} className={`float-item f${i}`}>
          {f}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [saved, dispatch] = useReducer(reducer, []);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>
      {/* floating background */}
      <FloatingFood />

      <NavBar
        savedCount={saved.length}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/product/:barcode"
          element={<DetailPage saved={saved} dispatch={dispatch} />}
        />
        <Route
          path="/saved"
          element={<SavedPage saved={saved} dispatch={dispatch} />}
        />
      </Routes>
    </div>
  );
}

export default App;