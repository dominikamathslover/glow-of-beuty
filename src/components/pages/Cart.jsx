import { CartContext } from "../context/CartContext.js";
import { useContext, useMemo, useState } from "react";
import { TiDelete } from "react-icons/ti";
import { TiPlusOutline } from "react-icons/ti";
import { TiMinusOutline } from "react-icons/ti";

export default function Cart() {
  const { cart, dispatch, totalItems } = useContext(CartContext);
  const [ordered, setOrdered] = useState(false);
  const total = useMemo(
    () =>
      cart
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
        .toFixed(2),
    [cart],
  );

  function handleBuy() {
    dispatch({ type: "clear" });
    setOrdered(true);
  }

  return (
    <main>
      {ordered ? (
        <div className="purchase-success">
          <h2>Thank you for your order!</h2>
          <p>Your order has been placed successfully.</p>
          <button
            className="btn-cart-summary"
            type="button"
            onClick={() => setOrdered(false)}
          >
            Close
          </button>
        </div>
      ) : cart.length === 0 ? (
        <div className="cart-container">
          <h1>Your cart is empty</h1>
        </div>
      ) : (
        <div className="cart-container">
          <h1> {totalItems} items in your cart</h1>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h2>{item.name}</h2>

                  <h4>
                    <span className="brand">{item.brand}</span>
                    <span className="item-details">
                      {" "}
                      {item.price} {item.currency}, {item.volume}
                    </span>
                  </h4>
                </div>
                <div className="btns-cart">
                  <button
                    className="btn-cart btn-less"
                    type="button"
                    onClick={() =>
                      dispatch({ type: "decrease", product: item })
                    }
                  >
                    <TiMinusOutline className="icon" />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn-cart btn-more"
                    type="button"
                    onClick={() => dispatch({ type: "add", product: item })}
                  >
                    <TiPlusOutline className="icon" />
                  </button>

                  <button
                    className="btn-cart btn-delete"
                    type="button"
                    onClick={() => dispatch({ type: "remove", product: item })}
                  >
                    <TiDelete className="icon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <h2>
            Total: {total} {cart[0].currency}
          </h2>
          <div className="btns-summary-cart">
            <button
              className="btn-cart-summary"
              type="button"
              onClick={handleBuy}
            >
              Buy
            </button>
            <button
              className="btn-cart-summary"
              type="button"
              onClick={() => dispatch({ type: "clear" })}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
