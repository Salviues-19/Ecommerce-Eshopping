// src/pages/CartPage.jsx
import React from "react";

function CartPage({ cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div
                key={item.id}
                className="d-flex justify-content-between align-items-center border p-3 mb-2 rounded shadow-sm"
              >
                <div className="d-flex align-items-center">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    style={{ width: "80px", height: "80px", objectFit: "contain" }}
                    className="me-3"
                  />
                  <div>
                    <h6 className="mb-1">{item.title}</h6>
                    <p className="mb-1">₹{Math.round(item.price * 80)}</p>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-sm btn-outline-secondary me-2"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn btn-sm btn-outline-secondary ms-2"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-sm btn-danger ms-3"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="border rounded p-3 shadow-sm">
              <h5>Cart Summary</h5>
              <p>Total Items: {cart.reduce((acc, item) => acc + item.quantity, 0)}</p>
              <p className="fw-bold">Total: ₹{Math.round(total * 80)}</p>
              <button className="btn btn-primary w-100">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
