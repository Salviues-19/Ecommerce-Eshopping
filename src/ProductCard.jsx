// import React from "react";

// export default function ProductCard({
//   product,
//   index,
//   onDragStart,
//   onDragOver,
//   onDrop,
//   draggingIndex,
// }) {
//   return (
//     <div
//       className={`product-card border ${draggingIndex === index ? "dragging" : ""}`}
//       draggable={true}
//       onDragStart={(e) => onDragStart(e, index)}
//       onDragOver={(e) => onDragOver(e, index)}
//       onDrop={(e) => onDrop(e, index)}
//     >
//       <img
//         src={product.image}
//         alt={product.title}
//         className="card-img-top"
//         style={{ height: 200, objectFit: "contain" }}
//       />
//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({
  product,
  index,
  onDragStart,
  onDragOver,
  onDrop,
  draggingIndex,
}) {
  return (
    <Link
      to={`/product/${product.id}`}   // ✅ This goes to ProductDetails.jsx
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        className={`card ${draggingIndex === index ? "border-primary" : ""}`}
        draggable
        onDragStart={(e) => onDragStart(e, index)}
        onDragOver={(e) => onDragOver(e, index)}
        onDrop={(e) => onDrop(e, index)}
        style={{
          minWidth: "180px",
          maxWidth: "220px",
          flex: "0 0 auto",
          cursor: "grab",
          backgroundColor: "#dcf1f3ff", // light blue background
          border: "1px solid #bccfdbff",
          padding: "10px",
          borderRadius: "5px",
          margin: "5px",
        }}
      >
        {/* Product Image */}
        <img
          src={product.thumbnail}
          className="card-img-top"
          alt={product.title}
          style={{ objectFit: "cover", height: "150px" }}
        />

        {/* Product Info */}
        <div className="card-body p-2">
          <h6
            className="card-title text-center"
            style={{
              fontSize: "0.8rem",
              height: "2.4em",
              overflow: "hidden",
            }}
          >
            {product.title}
          </h6>

          <p
            className="card-text text-truncate"
            style={{ fontSize: "0.75rem" }}
          >
            {product.description}
          </p>

          <span
            className="fw-bold d-block text-center"
            style={{ fontSize: "0.9rem" }}
          >
            ₹{Math.floor(product.price * 50)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;


// import React from "react";

// export default function ProductCard({ product }) {
//   return (
//     <div className="card m-2" style={{ width: "200px" }}>
//       <img
//         src={product.image}
//         className="card-img-top"
//         alt={product.title}
//         style={{ height: "200px", objectFit: "contain" }}
//       />
//       <div className="card-body p-2">
//         <h6 className="card-title" style={{ fontSize: "14px" }}>
//           {product.title}
//         </h6>
//         <p className="card-text mb-1">
//           <span className="fw-bold">₹{product.price}</span>{" "}
//           <span className="text-decoration-line-through text-muted">
//             ₹{Math.floor(product.price * 1.2)}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }
