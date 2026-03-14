import React from "react";
import "../styles/ProductCard.css";

function ProductCard({ product, onAddToCart }) {

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-footer">

          <span className="product-price">
            {product.price}
          </span>

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );

}

export default ProductCard;