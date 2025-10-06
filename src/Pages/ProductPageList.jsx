import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const INR = (usd) => Math.round(usd * 80);

function ProductPageList({ cart, addToCart, updateQuantity }) {
    const { id } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
   
   

    useEffect(() => {
        let apiCategory = "";

        if (id === "smartphones") apiCategory = "smartphones";
        else if (id === "laptops") apiCategory = "laptops";
        else if (id === "fragrances") apiCategory = "fragrances";
        else if (id === "groceries") apiCategory = "groceries";
       
         else if (id === "furniture") apiCategory = "furniture";
          else if (id === "womens-bags") apiCategory = "womens-bags";
           else if (id === "home-decoration") apiCategory = "home-decoration";
            else if (id === "sunglasses") apiCategory = "groceries";
            else if (id === "womens-jewellery") apiCategory = "womens-jewellery";
             else if (id === "tops") apiCategory = "tops";
              else if (id ===  "womens-dresses") apiCategory =  "womens-dresses";
               else if (id === "womens-shoes") apiCategory = "womens-shoes";
                else if (id === "mens-watches") apiCategory = "mens-watches"
                 else if (id === "mens-shirts") apiCategory = "groceries";
                  else if (id === "mens-shoes") apiCategory = "groceries";
                   else if (id === "sunglasses") apiCategory = "groceries";
                    


        if (!apiCategory) {
            setProducts([]);
            setLoading(false);
            return;
        }

        fetch(`https://dummyjson.com/products/category/${apiCategory}`)
            .then((res) => res.json())
            .then((data) => {
                setProducts(data.products || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

  
    return (
             <div className="container-fluid mt-3 px-2">
            <div className="row g-2">

                {/* Cards */}
                <div className="col-lg-9">
                    <h2 className="fw-bold text-capitalize mb-4">{id} Products</h2>
                    <div className="row">
                        {products.map((p) => (
                            <div key={p.id} className="col-sm-6 col-md-4 col-lg-3 mb-2">
                                <div className="card h-100 shadow-sm border-0 bg-secondary-subtle">
                                    <div
                                        className="d-flex align-items-center justify-content-center bg-light"
                                        style={{ height: "220px" }}
                                    >
                                        <img
                                            src={p.images && p.images.length > 0 ? p.images[0] : ""}
                                            alt={p.title}
                                            style={{
                                                maxHeight: "200px",
                                                width: "auto",
                                                objectFit: "contain",
                                            }}
                                        />
                                    </div>

                                    <div className="card-body d-flex flex-column">
                                        <h6 className="card-title mb-1">{p.title}</h6>
                                        <p className="text-muted mb-3">₹{Math.round(p.price * 80)}</p>
                                        <div className="mt-auto d-flex gap-2">
                                            <button className="btn btn-primary btn-sm px-1">
                                                Buy Now
                                            </button>
                                            <button
                                                className="btn btn-outline-success btn-sm px-1"
                                                onClick={() => addToCart(p)}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SIDEBAR */}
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

  


export default ProductPageList;


// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const INR = (usd) => Math.round(usd * 80);

// function ProductPageList({ cart, addToCart, updateQuantity }) {
//   const { id } = useParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let apiCategory = id;

//     // Fix wrong mappings
//     const validCategories = [
//       "smartphones",
//       "laptops",
//       "fragrances",
//       "groceries",
//       "furniture",
//       "womens-bags",
//       "home-decoration",
//       "sunglasses",
//       "womens-jewellery",
//       "tops",
//       "womens-dresses",
//       "womens-shoes",
//       "mens-watches",
//       "mens-shirts",
//       "mens-shoes",
//     ];

//     if (!validCategories.includes(id)) {
//       setProducts([]);
//       setLoading(false);
//       return;
//     }

//     fetch(`https://dummyjson.com/products/category/${apiCategory}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data.products || []);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, [id]);

//   if (loading) return <p className="text-center mt-4">Loading...</p>;
//   if (!products.length) return <p className="text-center mt-4">No products found</p>;

//   return (
//     <div className="container-fluid mt-3 px-2">
//       <div className="row g-2">
//         {/* PRODUCT CARDS */}
//         <div className="col-lg-9">
//           <h2 className="fw-bold text-capitalize mb-4">{id} Products</h2>
//           <div className="row g-2">
//             {products.map((p) => (
//               <div key={p.id} className="col-sm-6 col-md-4 col-lg-3 mb-2">
//                 <div className="card h-100 shadow-sm border-0">
//                   <div
//                     className="d-flex align-items-center justify-content-center bg-light"
//                     style={{ height: "220px" }}
//                   >
//                     <img
//                       src={p.images?.[0] || ""}
//                       alt={p.title}
//                       style={{ maxHeight: "200px", width: "auto", objectFit: "contain" }}
//                     />
//                   </div>
//                   <div className="card-body d-flex flex-column">
//                     <h6 className="card-title mb-1">{p.title}</h6>
//                     <p className="text-muted mb-3">₹{INR(p.price)}</p>
//                     <div className="mt-auto d-flex gap-2">
//                       <button className="btn btn-primary btn-sm px-1">Buy Now</button>
//                       <button className="btn btn-outline-success btn-sm px-1" onClick={() => addToCart(p)}>
//                         Add to Cart
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CART SIDEBAR */}
//         <div className="col-lg-3">
//           <div className="card shadow-sm sticky-top" style={{ top: "80px" }}>
//             <div className="card-header bg-dark text-white">
//               <h5 className="mb-0">🛒 Your Cart</h5>
//             </div>
//             <div className="card-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
//               {cart.length === 0 ? (
//                 <p className="text-muted">Cart is empty</p>
//               ) : (
//                 cart.map((item) => (
//                   <div key={item.id} className="d-flex justify-content-between align-items-center mb-3">
//                     <div>
//                       <h6 className="mb-1">{item.title}</h6>
//                       <p className="mb-0">
//                         ₹{INR(item.price)} × {item.quantity}
//                       </p>
//                     </div>
//                     <div>
//                       <button
//                         className="btn btn-sm btn-outline-secondary me-1"
//                         onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                       >
//                         -
//                       </button>
//                       <button
//                         className="btn btn-sm btn-outline-secondary"
//                         onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                       >
//                         +
//                       </button>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//             {cart.length > 0 && (
//               <div className="card-footer">
//                 <h6>Total: ₹{cart.reduce((sum, i) => sum + INR(i.price) * i.quantity, 0)}</h6>
//                 <button className="btn btn-success w-100">Checkout</button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductPageList;
