import { products } from "../../assets/data/products.js";
import { FaStar } from "react-icons/fa";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext.js";
import { useSearchParams } from "react-router";
import Categories from "../layout/Categories.jsx";

function ProductCard({ item }) {
  const { dispatch } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-description">
      <h2>{item.name}</h2>
      <h3>
        {item.price} {item.currency}
      </h3>
      <h5>Quantity</h5>

      {item.stock !== 0 && (
        <select
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        >
          {Array.from({ length: item.stock }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      )}

      <div>
        {Array.from({ length: Math.round(item.rating) }, (_, i) => (
          <FaStar key={i} />
        ))}
      </div>
      {item.inStock ? (
        <button
          className="btn btn-add"
          type="button"
          onClick={() => dispatch({ type: "add", product: item, quantity })}
        >
          Buy now
        </button>
      ) : (
        "Out of stock"
      )}
    </div>
  );
}

export default function Shop() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const filteredProducts = category
    ? products.filter((item) => item.category === category)
    : products;
  return (
    <main className="shop-main">
      <div>
        {category && (
          <h1 className="category-title">
            {category[0].toUpperCase()}
            {category.slice(1)}
          </h1>
        )}

        {filteredProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
      <div className="shop-categories-container">
        <Categories categoryStyle="shop" />
      </div>
    </main>
  );
}
