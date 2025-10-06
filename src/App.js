// // import React from 'react';
// // import logo from './logo.svg';
// // import './App.css';
// // import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
// // import Home from './Pages/Home';
// // import Products from './Pages/Products';
// // import CartPage from './Pages/CartPage';
// // import Layout from './Components/Layout'
// // import { useState } from 'react';




// // function App() {

// //   const [cart, setCart] = useState([]);
  

// //   // Add to cart
// //   const addToCart = (product) => {
// //     setCart((prev) => {
// //       const exists = prev.find((item) => item.id === product.id);
// //       if (exists) {
// //         return prev.map((item) =>
// //           item.id === product.id
// //             ? { ...item, quantity: item.quantity + 1 }
// //             : item
// //         );
// //       } else {
// //         return [...prev, { ...product, quantity: 1 }];
// //       }
// //     });
// //   };

// //   // Update quantity
// //   const updateQuantity = (id, qty) => {
// //     setCart((prev) =>
// //       prev.map((item) =>
// //         item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
// //       )
// //     );
// //   };

// //   //3.DELETE the product
// //   const removeFromCart = (id) => {
// //   setCart((prev) => prev.filter((item) => item.id !== id));
// // };


// //   return (
    
// //  <>
// //   <BrowserRouter>
// //         <Routes>
// //           <Route
// //             path="/"
// //             element={
// //               <Layout
// //                 cart={cart}
// //                 addToCart={addToCart}
// //                 updateQuantity={updateQuantity}
// //               />
// //             }
// //           >
// //             <Route index element={<Home />} />
// //             <Route path="products" element={<Products />} />
// //             <Route
// //               path="cart"
// //               element={
// //                 <CartPage
// //                   cart={cart}
// //                   updateQuantity={updateQuantity}
// //                   removeFromCart={removeFromCart}
// //                 />
// //               }
// //             />
           
// //           </Route>

// //           <Route
// //             path="/cart"
// //             element={
// //               <CartPage
// //                 cart={cart}
// //                 updateQuantity={updateQuantity}
// //                 removeFromCart={removeFromCart}
// //               />
// //             }
// //           />
// //         </Routes>
// //       </BrowserRouter>
// //     </>
 
   
// //   );
// // }

// // export default App;


import React from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './Pages/Home';
import Products from './Pages/Products';
import CartPage from './Pages/CartPage';
import Layout from './Components/Layout';
import ProductPageList from './Pages/ProductPageList';

import ProductDetails from './ProductDetails';
import { useState } from 'react';
import Login from './Pages/Login';
import Register from './Pages/Register';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  // Add to cart
  // const addToCart = (product) => {
  //   setCart((prev) => {
  //     const exists = prev.find((item) => item.id === product.id);
  //     if (exists) {
  //       return prev.map((item) =>
  //         item.id === product.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     } else {
  //       return [...prev, { ...product, quantity: 1 }];
  //     }
  //   });
  // };

  // new add to cart

  const addToCart = (product) => {
  if (!user) {
    alert("Please login first!");
    return;
  }

  setCart((prev) => {
    const exists = prev.find((item) => item.id === product.id);
    let updatedCart;

    if (exists) {
      updatedCart = prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...prev, { ...product, quantity: 1 }];
    }

    // ✅ Sync with db.json
    fetch(`http://localhost:5000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart: updatedCart }),
    });

    return updatedCart;
  });
};


  // Update quantity
  // const updateQuantity = (id, qty) => {
  //   setCart((prev) =>
  //     prev.map((item) =>
  //       item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
  //     )
  //   );
  // };

  // new update quantity

  const updateQuantity = (id, qty) => {
  if (!user) return;

  setCart((prev) => {
    const updatedCart = prev.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
    );

    // ✅ Sync with db.json
    fetch(`http://localhost:5000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart: updatedCart }),
    });

    return updatedCart;
  });
};


  // DELETE product
  // const removeFromCart = (id) => {
  //   setCart((prev) => prev.filter((item) => item.id !== id));
  // };

  // new removefromcart

  const removeFromCart = (id) => {
  if (!user) return;

  setCart((prev) => {
    const updatedCart = prev.filter((item) => item.id !== id);

    // ✅ Sync with db.json
    fetch(`http://localhost:5000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart: updatedCart }),
    });

    return updatedCart;
  });
};


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout
                cart={cart}
                addToCart={addToCart}
                updateQuantity={updateQuantity}
                user={user}
                setUser={setUser}
              />
            }
          >
           <Route path="login" element={<Login setUser={setUser} setCart={setCart} />} />
             <Route path="register" element={<Register />} />
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route
              path="cart"
              element={
                <CartPage
                  cart={cart}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              }
            />
            <Route
              path="productpage/:id"
              element={
                <ProductPageList
                  cart={cart}
                  addToCart={addToCart}
                  updateQuantity={updateQuantity}
                />
              }
            />

              <Route
           path="/product/:id"
           element={
            <ProductDetails
              cart={cart}
              addToCart={addToCart}
              updateQuantity={updateQuantity}
            />
          }
         /> 

          </Route>

          {/* fallback routes */}
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />

        
         
        </Routes>
        
      </BrowserRouter>
    </>
  );
}

export default App;

// import React, { useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./Pages/Home";
// import Products from "./Pages/Products";
// import CartPage from "./Pages/CartPage";
// import Layout from "./Components/Layout";
// import ProductPageList from "./Pages/ProductPageList";
// import ProductDetails from "./Pages/ProductDetails";

// function App() {
//   const [cart, setCart] = useState([]);

//   // Add to cart
//   const addToCart = (product) => {
//     setCart((prev) => {
//       const exists = prev.find((item) => item.id === product.id);
//       if (exists) {
//         return prev.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       } else {
//         return [...prev, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   // Update quantity
//   const updateQuantity = (id, qty) => {
//     setCart((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
//       )
//     );
//   };

//   // Remove from cart
//   const removeFromCart = (id) => {
//     setCart((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <Layout
//               cart={cart}
//               addToCart={addToCart}
//               updateQuantity={updateQuantity}
//             />
//           }
//         >
//           <Route index element={<Home />} />
//           <Route path="products" element={<Products />} />
//           <Route
//             path="cart"
//             element={
//               <CartPage
//                 cart={cart}
//                 updateQuantity={updateQuantity}
//                 removeFromCart={removeFromCart}
//               />
//             }
//           />
//           <Route
//             path="productpage/:id"
//             element={
//               <ProductPageList
//                 cart={cart}
//                 addToCart={addToCart}
//                 updateQuantity={updateQuantity}
//               />
//             }
//           />
//         </Route>

//         {/* Fallback routes */}
//         <Route
//           path="/cart"
//           element={
//             <CartPage
//               cart={cart}
//               updateQuantity={updateQuantity}
//               removeFromCart={removeFromCart}
//             />
//           }
//         />
//         <Route
//           path="/product/:id"
//           element={
//             <ProductDetails
//               cart={cart}
//               addToCart={addToCart}
//               updateQuantity={updateQuantity}
//             />
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

