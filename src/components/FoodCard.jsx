import { useNavigate } from "react-router-dom";

function FoodCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() =>
        navigate(`/product/${product.code}`)
      }
    >
      <img
        src={
          product.image_front_small_url ||
          product.image_small_url ||
          "https://via.placeholder.com/100"
        }
        alt={product.product_name}
        width="100"
      />

      <h3>{product.product_name}</h3>
      <p>{product.brands}</p>
    </div>
  );
}

export default FoodCard;