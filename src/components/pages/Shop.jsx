import { products } from "../../assets/data/products.js";
import { FaStar } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext.js";

export default function Shop() {
  const { dispatch } = useContext(CartContext);

  return (
    <main>
      <h1>Shop</h1>
      <>
        {products.map((item) => (
          <div className="product-description" key={item.id}>
            <h2>{item.name}</h2>
            <h3>
              {item.price} {item.currency}
            </h3>
            <h5>Quantity</h5>

            {item.stock !== 0 && (
              <select name="" id="">
                {Array.from({ length: item.stock }).map((item, index) => (
                  <option value={index + 1}>{index + 1}</option>
                ))}
              </select>
            )}

            <div>
              {Array.from({ length: Math.round(item.rating) }, (item, i) => (
                <FaStar key={i} />
              ))}
            </div>
            {item.inStock ? (
              <button
                className="btn btn-add"
                type="button"
                onClick={() => dispatch({ type: "add", product: item })}
              >
                Buy now
              </button>
            ) : (
              "Out of stock"
            )}
          </div>
        ))}
      </>
    </main>
  );
}
