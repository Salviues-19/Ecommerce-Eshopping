import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useNavigate } from "react-router-dom";



const INR = (usd) => Math.round(usd * 80);

function ProductDetails({ cart, addToCart, updateQuantity }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://dummyjson.com/product/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (!product) return <p className="text-center mt-4">Product not found</p>;

  return (
    <div className="container-fluid mt-3 px-2">
      <div className="row g-2">
        {/* LEFT - Product Image */}
        <div className="col-lg-4">
          <div className="card shadow-sm p-3">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="img-fluid rounded"
            />
          </div>
        </div>

        {/* CENTER - Product Details */}
        <div className="col-lg-5">
          <h2 className="fw-bold">{product.title}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="text-success mb-3">₹{INR(product.price)}</h4>

          <div className="d-flex gap-2">
            <button
              className="btn btn-warning"
             onClick={() => {
    addToCart(product);
   
  }}
            >
              Add to Cart
            </button>
            <button className="btn btn-success">Buy Now</button>
          </div>
        </div>

        {/* RIGHT - Cart Sidebar */}
        <div className="col-lg-3">
          <div className="card shadow-sm sticky-top" style={{ top: "80px" }}>
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">🛒 Your Cart</h5>
            </div>
            <div className="card-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
              {cart.length === 0 ? (
                <p className="text-muted">Cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between align-items-center mb-3"
                  >
                    <div>
                      <h6 className="mb-1">{item.title}</h6>
                      <p className="mb-0">
                        ₹{INR(item.price)} × {item.quantity}
                      </p>
                    </div>
                    <div>
                      <button
                        className="btn btn-sm btn-outline-secondary me-1"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="card-footer">
                <h6>
                  Total: ₹
                  {cart.reduce((sum, i) => sum + INR(i.price) * i.quantity, 0)}
                </h6>
                <button className="btn btn-success w-100">Checkout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
