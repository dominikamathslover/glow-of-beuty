import { products } from "../../assets/data/products.js";
import { FaStar } from "react-icons/fa";

export default function Shop() {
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
            <div>
              {Array.from({ length: Math.round(item.rating) }, (item, i) => (
                <FaStar key={i} />
              ))}
            </div>
            {item.inStock ? (
              <button className="btn btn-add" type="button">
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
