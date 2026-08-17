import React from "react";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Accessories",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      category: "Accessories",
    },
  ];

  return (
    <div className="product-container">
      <div className="product-wrapper">
        <h1 className="product-heading">
          Product List
        </h1>

        <div className="product-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
            >
              <div className="product-icon">
                <span>📦</span>
              </div>

              <h2 className="product-name">
                {product.name}
              </h2>

              <p className="product-category">
                {product.category}
              </p>

              <p className="product-price">
                ₹{product.price}
              </p>
              
              <button className="product-button">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
