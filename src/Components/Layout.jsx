// import React, { useState } from "react";
// import { Outlet, useNavigate } from "react-router-dom";
// import { FaShoppingCart } from "react-icons/fa";
// import Footer from "../Footer";

// function Layout({ cart, addToCart, updateQuantity, currentUser }) {
//   const navigate = useNavigate();
//   const [search, setSearch] = useState("");

//   const categories = [
//     "smartphones", "laptops", "fragrances", "skincare", "groceries",
//     "home-decoration", "furniture", "tops", "womens-dresses", "womens-shoes",
//     "mens-shirts", "mens-shoes", "mens-watches", "womens-watches",
//     "womens-bags", "womens-jewellery", "sunglasses", "automotive",
//     "motorcycle", "lighting"
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (search.trim() !== "") {
//       navigate(`/productpage/${search.toLowerCase()}`);
//     }
//   };

//   const handleCategoryChange = (e) => {
//     const selected = e.target.value;
//     if (selected) {
//       navigate(`/productpage/${selected}`);
//     } else {
//       navigate("/products");
//     }
//   };

//   return (
//     <>
//      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
//   {/* Brand */}
//   <a className="navbar-brand fw-bold" href="/">EShop</a>

//   {/* Hamburger */}
//   <button
//     className="navbar-toggler"
//     type="button"
//     data-bs-toggle="collapse"
//     data-bs-target="#navbarContent"
//     aria-controls="navbarContent"
//     aria-expanded="false"
//     aria-label="Toggle navigation"
//   >
//     <span className="navbar-toggler-icon"></span>
//   </button>

//   {/* Collapsible Content */}
//   <div className="collapse navbar-collapse" id="navbarContent">
//     {/* Left Nav Links */}
//     <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//       <li className="nav-item">
//         <a className="nav-link active" href="#">Home</a>
//       </li>
//       <li className="nav-item">
//         <a className="nav-link" href="#">Shop</a>
//       </li>
//     </ul>

//     {/* Search Box */}
//     <form className="d-flex flex-grow-1 flex-sm-grow-0 me-sm-3 my-2 my-lg-0" role="search">
//       <input
//         className="form-control me-2"
//         type="search"
//         placeholder="Search"
//         aria-label="Search"
//       />
//       <button className="btn btn-light" type="submit">Search</button>
//     </form>

//     {/* Account + Cart */}
//     <div className="d-flex flex-column flex-sm-row gap-2 mt-2 mt-sm-0">
//       <a className="btn btn-light" href="#">Account</a>
//       <a className="btn btn-warning" href="#">Cart</a>
//     </div>
//   </div>
// </nav>


//       {/* Main Content */}
//       <div style={{ marginTop: "80px" }}>
//         <Outlet context={{ cart, addToCart, updateQuantity }} />
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default Layout;


import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import Footer from "../Footer";

function Layout({ cart, addToCart, updateQuantity, currentUser }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const categories = [
    "smartphones", "laptops", "fragrances", "skincare", "groceries",
    "home-decoration", "furniture", "tops", "womens-dresses", "womens-shoes",
    "mens-shirts", "mens-shoes", "mens-watches", "womens-watches", "womens-bags",
    "womens-jewellery", "sunglasses", "automotive", "motorcycle", "lighting"
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/productpage/${search.toLowerCase()}`);
    }
  };

  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    if (selected) {
      navigate(`/productpage/${selected}`);
    } else {
      navigate("/products");
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3 fixed-top shadow">
        {/* Logo */}
        <a className="navbar-brand fw-bold" href="/" style={{ fontSize: "22px" }}>
          EShop
        </a>

        {/* Hamburger Toggle (mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* Delivering Address - hide on xs */}
          <div className="text-white mx-3 d-none d-md-block">
            <small>
              Delivering to {currentUser ? currentUser.address : "Chennai 600090"}
            </small>
            <br />
            <strong>Change location</strong>
          </div>

          {/* Search Bar (flex-column on mobile) */}
          <form
            className="d-flex flex-grow-1 mx-3 flex-column flex-sm-row gap-2 my-2 my-lg-0"
            onSubmit={handleSearch}
          >
            <select
              className="form-select"
              style={{ maxWidth: "150px" }}
              onChange={handleCategoryChange}
            >
              <option value="">All</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              className="form-control"
              type="search"
              placeholder="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-warning" type="submit">
              🔍
            </button>
          </form>

          {/* Right Section - account, orders, cart */}
          <div className="d-flex align-items-center text-white gap-4 ms-lg-auto my-3 my-lg-0">
            {currentUser ? (
              <div className="text-center text-lg-start">
                <small>Hello, {currentUser.name}</small>
                <br />
                <strong>Account & Lists</strong>
              </div>
            ) : (
              <div
                className="text-center text-lg-start"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/login")}
              >
                <small>Hello, sign in</small>
                <br />
                <strong>Account & Lists</strong>
              </div>
            )}

            <div className="text-center text-lg-start">
              <small>Returns</small>
              <br />
              <strong>& Orders</strong>
            </div>

            <button
              className="btn btn-outline-light d-flex align-items-center"
              onClick={() => navigate("/cart")}
            >
              <FaShoppingCart className="me-2" />
              Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </button>
          </div>
        </div>
      </nav>

      {/* Add top margin so content not hidden behind navbar */}
      <div className="container-fluid" style={{ marginTop: "90px" }}>
        <Outlet context={{ cart, addToCart, updateQuantity }} />
      </div>

      <Footer />
    </>
  );
}

export default Layout;
