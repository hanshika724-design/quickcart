import React from "react";
import "../styles/CartSidebar.css";

function CartSidebar({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem
}) {

  const total = cart.reduce(
    (sum, item) =>
      sum + parseFloat(item.price.replace("$","")) * item.quantity,
    0
  );

  return (

    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>

      <div className="cart-header">

        <h2>Your Cart</h2>

        <button onClick={onClose}>X</button>

      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (

        cart.map(item => (

          <div key={item.id} className="cart-item">

            <img src={item.image} width="60"/>

            <div>

              <h4>{item.name}</h4>

              <p>{item.price}</p>

              <div>

                <button
                  onClick={() =>
                    onUpdateQuantity(item.id,-1)
                  }
                >
                  -
                </button>

                {item.quantity}

                <button
                  onClick={() =>
                    onUpdateQuantity(item.id,1)
                  }
                >
                  +
                </button>

              </div>

            </div>

            <button
              onClick={() => onRemoveItem(item.id)}
            >
              Remove
            </button>

          </div>

        ))

      )}

      <h3>Total: ${total.toFixed(2)}</h3>

    </div>

  );

}

export default CartSidebar;