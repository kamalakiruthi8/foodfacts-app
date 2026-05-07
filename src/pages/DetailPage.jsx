import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function DetailPage({ saved = [], dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        setProduct(res.data.product);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [barcode]);

  if (loading) return <p>Loading product...</p>;

  if (!product) return <p>No product found 😢</p>;

  const isSaved = saved.some((p) => p.code === barcode);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h1>{product.product_name}</h1>

      <img
        src={
          product.image_front_url ||
          product.image_small_url ||
          "https://via.placeholder.com/150"
        }
        alt={product.product_name}
        width="150"
      />

      <p>Brand: {product.brands}</p>

      <p>Calories: {product.nutriments?.["energy-kcal_100g"] || "N/A"}</p>
      <p>Protein: {product.nutriments?.proteins_100g || "N/A"}</p>
      <p>Carbs: {product.nutriments?.carbohydrates_100g || "N/A"}</p>
      <p>Fat: {product.nutriments?.fat_100g || "N/A"}</p>

      <button
        onClick={() =>
          dispatch({
            type: isSaved ? "REMOVE" : "ADD",
            product,
            code: barcode,
          })
        }
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  );
}

export default DetailPage;