import { products } from "../../assets/data/products.js";
import { Link } from "react-router";
const categories = [...new Set(products.map((item) => item.category))];

export default function Categories(props) {
  return (
    <div className="category-container">
      {categories.map((item) => (
        <Link
          to={`/shop?category=${encodeURIComponent(item)}`}
          className={`category-item ${props.categoryStyle}`}
          key={item}
        >
          {item}
        </Link>
      ))}
    </div>
  );
}
