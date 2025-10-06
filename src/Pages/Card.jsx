// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import { useNavigate } from "react-router-dom";

// const categories1 = [
//     { name: "smartphones", label: "mobiles", img: "./assets/mobileC.jpeg" },
//     { name: "laptops", label: "Laptops", img: "./assets/mobileE.jpeg" },
//     { name: "fragrances", label: "fragrances", img: "./assets/e2.webp" },
//     { name: "groceries", label: "Home Decor", img: "./assets/e4.webp" },
     
// ];

// const categories2 = [
//     { name: "furniture", label: "furniture", img: "./assets/mobileC.jpeg" },
//     { name: "womens-bags", label: "womens-bags", img: "./assets/mobileE.jpeg" },
//     { name: "home-decoration", label: "home-decoration", img: "./assets/e2.webp" },
//     { name: "sunglasses", label: "Home Decor", img: "./assets/e4.webp" },
     
// ];

// const categories3 = [
//     { name: "womens-jewellery", label: "womens-jewellery", img: "./assets/mobileC.jpeg" },
//     { name: "tops", label:  "tops", img: "./assets/mobileE.jpeg" },
//     { name: "womens-dresses", label: "womens-dresses", img: "./assets/e2.webp" },
//     { name: "womens-shoes", label: "womens-shoes", img: "./assets/e4.webp" },
     
// ];

// const categories4 = [
//     { name: "mens-watches", label: "mens-watches", img: "./assets/mobileC.jpeg" },
//     { name: "mens-shirts", label: "mens-shirts", img: "./assets/mobileE.jpeg" },
//      { name: "mens-shoes", label: "mens-shoes", img: "./assets/e4.webp" },
//     { name: "sunglasses", label: "sunglasses", img: "./assets/e2.webp" },
   
     
// ];

// function Card() {
//     const navigate = useNavigate();
//     return (
//         <div
//             className="p-3"
//             style={{
//                 background: "linear-gradient(to bottom, #cce5ff, #cce5ff)",
//                 borderRadius: "0px",
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
//                 gap: "1rem",
//             }}
//         >
//             <div className="card shadow-sm" style={{ width: "300px" }}>
//                 <div className="card-body p-3">
//                     {/* Title */}
//                     <h2 className="fw-bold fs-6 mb-3">
//                         Revamp your home in style
//                     </h2>

//                     {/* Grid */}
//                     <div className="row g-2">
//                         {categories1.map((c) => (
//                             <div
//                                 key={c.name}
//                                 className="col-6 text-center p-2"
//                                 onClick={() => navigate(`/productpage/${c.name}`)}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 <img
//                                     src={c.img}
//                                     alt={c.label}
//                                     className="img-fluid rounded mb-1"
//                                     style={{
//                                         height: "80px",
//                                         width: "100%",
//                                         objectFit: "contain",
//                                     }}
//                                 />
//                                 <p className="small mb-0">{c.label}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Explore all link */}
//                     <div className="mt-2">
//                         <a
//                             href="#"
//                             onClick={(e) => {
//                                 e.preventDefault();
//                                 navigate("/products");
//                             }}
//                             className="text-primary text-decoration-none small"
//                         >
//                             Explore all
//                         </a>
//                     </div>
//                 </div>
//             </div>

//             {/* 2nd card */}

//             <div className="card shadow-sm" style={{ width: "300px" }}>
//                 <div className="card-body p-3">
//                     {/* Title */}
//                     <h2 className="fw-bold fs-6 mb-3">
//                         Revamp your home in style
//                     </h2>

//                     {/* Grid */}
//                     <div className="row g-2">
//                         {categories2.map((c) => (
//                             <div
//                                 key={c.name}
//                                 className="col-6 text-center p-2"
//                                 onClick={() => navigate(`/productpage/${c.name}`)}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 <img
//                                     src={c.img}
//                                     alt={c.label}
//                                     className="img-fluid rounded mb-1"
//                                     style={{
//                                         height: "80px",
//                                         width: "100%",
//                                         objectFit: "contain",
//                                     }}
//                                 />
//                                 <p className="small mb-0">{c.label}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Explore all link */}
//                     <div className="mt-2">
//                         <a
//                             href="#"
//                             onClick={(e) => {
//                                 e.preventDefault();
//                                 navigate("/products");
//                             }}
//                             className="text-primary text-decoration-none small"
//                         >
//                             Explore all
//                         </a>
//                     </div>
//                 </div>
//             </div>

//             {/* 3rd card */}
//             <div className="card shadow-sm" style={{ width: "300px" }}>
//                 <div className="card-body p-3">
//                     {/* Title */}
//                     <h2 className="fw-bold fs-6 mb-3">
//                         Revamp your home in style
//                     </h2>

//                     {/* Grid */}
//                     <div className="row g-2">
//                         {categories3.map((c) => (
//                             <div
//                                 key={c.name}
//                                 className="col-6 text-center p-2"
//                                 onClick={() => navigate(`/productpage/${c.name}`)}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 <img
//                                     src={c.img}
//                                     alt={c.label}
//                                     className="img-fluid rounded mb-1"
//                                     style={{
//                                         height: "80px",
//                                         width: "100%",
//                                         objectFit: "contain",
//                                     }}
//                                 />
//                                 <p className="small mb-0">{c.label}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Explore all link */}
//                     <div className="mt-2">
//                         <a
//                             href="#"
//                             onClick={(e) => {
//                                 e.preventDefault();
//                                 navigate("/products");
//                             }}
//                             className="text-primary text-decoration-none small"
//                         >
//                             Explore all
//                         </a>
//                     </div>
//                 </div>
//             </div>


//             {/* 4th card */}

//             <div className="card shadow-sm" style={{ width: "300px" }}>
//                 <div className="card-body p-3">
//                     {/* Title */}
//                     <h2 className="fw-bold fs-6 mb-3">
//                         Revamp your home in style
//                     </h2>

//                     {/* Grid */}
//                     <div className="row g-2">
//                         {categories4.map((c) => (
//                             <div
//                                 key={c.name}
//                                 className="col-6 text-center p-2"
//                                 onClick={() => navigate(`/productpage/${c.name}`)}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 <img
//                                     src={c.img}
//                                     alt={c.label}
//                                     className="img-fluid rounded mb-1"
//                                     style={{
//                                         height: "80px",
//                                         width: "100%",
//                                         objectFit: "contain",
//                                     }}
//                                 />
//                                 <p className="small mb-0">{c.label}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Explore all link */}
//                     <div className="mt-2">
//                         <a
//                             href="#"
//                             onClick={(e) => {
//                                 e.preventDefault();
//                                 navigate("/products");
//                             }}
//                             className="text-primary text-decoration-none small"
//                         >
//                             Explore all
//                         </a>
//                     </div>
//                 </div>
//             </div>



//         </div>



//     //      <div className="container my-4">
//     //   <div className="row g-3">
//     //     {/* Card 1 */}
//     //     <div className="col-12 col-md-6 col-lg-3">
//     //       <div className="card shadow-sm h-100">
//     //         <div className="card-body p-3">
//     //           <h2 className="fw-bold fs-6 mb-3">Revamp your home in style</h2>
//     //           <div className="row g-2">
//     //             {categories1.map((c) => (
//     //               <div
//     //                 key={c.name}
//     //                 className="col-6 text-center p-2"
//     //                 onClick={() => navigate(`/productpage/${c.name}`)}
//     //                 style={{ cursor: "pointer" }}
//     //               >
//     //                 <img
//     //                   src={c.img}
//     //                   alt={c.label}
//     //                   className="img-fluid rounded mb-1"
//     //                   style={{ height: "80px", objectFit: "contain" }}
//     //                 />
//     //                 <p className="small mb-0">{c.label}</p>
//     //               </div>
//     //             ))}
//     //           </div>
//     //           <div className="mt-2">
//     //             <a
//     //               href="#"
//     //               onClick={(e) => {
//     //                 e.preventDefault();
//     //                 navigate("/products");
//     //               }}
//     //               className="text-primary text-decoration-none small"
//     //             >
//     //               Explore all
//     //             </a>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     </div>

//     //     {/* Card 2 */}
//     //     <div className="col-12 col-md-6 col-lg-3">
//     //       <div className="card shadow-sm h-100">
//     //         <div className="card-body p-3">
//     //           <h2 className="fw-bold fs-6 mb-3">Revamp your home in style</h2>
//     //           <div className="row g-2">
//     //             {categories2.map((c) => (
//     //               <div
//     //                 key={c.name}
//     //                 className="col-6 text-center p-2"
//     //                 onClick={() => navigate(`/productpage/${c.name}`)}
//     //                 style={{ cursor: "pointer" }}
//     //               >
//     //                 <img
//     //                   src={c.img}
//     //                   alt={c.label}
//     //                   className="img-fluid rounded mb-1"
//     //                   style={{ height: "80px", objectFit: "contain" }}
//     //                 />
//     //                 <p className="small mb-0">{c.label}</p>
//     //               </div>
//     //             ))}
//     //           </div>
//     //           <div className="mt-2">
//     //             <a
//     //               href="#"
//     //               onClick={(e) => {
//     //                 e.preventDefault();
//     //                 navigate("/products");
//     //               }}
//     //               className="text-primary text-decoration-none small"
//     //             >
//     //               Explore all
//     //             </a>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     </div>

//     //     {/* Card 3 */}
//     //     <div className="col-12 col-md-6 col-lg-3">
//     //       <div className="card shadow-sm h-100">
//     //         <div className="card-body p-3">
//     //           <h2 className="fw-bold fs-6 mb-3">Revamp your home in style</h2>
//     //           <div className="row g-2">
//     //             {categories3.map((c) => (
//     //               <div
//     //                 key={c.name}
//     //                 className="col-6 text-center p-2"
//     //                 onClick={() => navigate(`/productpage/${c.name}`)}
//     //                 style={{ cursor: "pointer" }}
//     //               >
//     //                 <img
//     //                   src={c.img}
//     //                   alt={c.label}
//     //                   className="img-fluid rounded mb-1"
//     //                   style={{ height: "80px", objectFit: "contain" }}
//     //                 />
//     //                 <p className="small mb-0">{c.label}</p>
//     //               </div>
//     //             ))}
//     //           </div>
//     //           <div className="mt-2">
//     //             <a
//     //               href="#"
//     //               onClick={(e) => {
//     //                 e.preventDefault();
//     //                 navigate("/products");
//     //               }}
//     //               className="text-primary text-decoration-none small"
//     //             >
//     //               Explore all
//     //             </a>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     </div>

//     //     {/* Card 4 */}
//     //     <div className="col-12 col-md-6 col-lg-3">
//     //       <div className="card shadow-sm h-100">
//     //         <div className="card-body p-3">
//     //           <h2 className="fw-bold fs-6 mb-3">Revamp your home in style</h2>
//     //           <div className="row g-2">
//     //             {categories4.map((c) => (
//     //               <div
//     //                 key={c.name}
//     //                 className="col-6 text-center p-2"
//     //                 onClick={() => navigate(`/productpage/${c.name}`)}
//     //                 style={{ cursor: "pointer" }}
//     //               >
//     //                 <img
//     //                   src={c.img}
//     //                   alt={c.label}
//     //                   className="img-fluid rounded mb-1"
//     //                   style={{ height: "80px", objectFit: "contain" }}
//     //                 />
//     //                 <p className="small mb-0">{c.label}</p>
//     //               </div>
//     //             ))}
//     //           </div>
//     //           <div className="mt-2">
//     //             <a
//     //               href="#"
//     //               onClick={(e) => {
//     //                 e.preventDefault();
//     //                 navigate("/products");
//     //               }}
//     //               className="text-primary text-decoration-none small"
//     //             >
//     //               Explore all
//     //             </a>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     </div>
//     //   </div>
//     // </div>
  


//     )
// }

// export default Card


// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import { useNavigate } from "react-router-dom";

// const categories1 = [
//   { name: "smartphones", label: "mobiles", img: "./assets/mobileC.jpeg" },
//   { name: "laptops", label: "Laptops", img: "./assets/mobileE.jpeg" },
//   { name: "fragrances", label: "fragrances", img: "./assets/e2.webp" },
//   { name: "groceries", label: "Home Decor", img: "./assets/e4.webp" },
// ];

// const categories2 = [
//   { name: "furniture", label: "furniture", img: "./assets/mobileC.jpeg" },
//   { name: "womens-bags", label: "womens-bags", img: "./assets/mobileE.jpeg" },
//   { name: "home-decoration", label: "home-decoration", img: "./assets/e2.webp" },
//   { name: "sunglasses", label: "Home Decor", img: "./assets/e4.webp" },
// ];

// const categories3 = [
//   { name: "womens-jewellery", label: "womens-jewellery", img: "./assets/mobileC.jpeg" },
//   { name: "tops", label: "tops", img: "./assets/mobileE.jpeg" },
//   { name: "womens-dresses", label: "womens-dresses", img: "./assets/e2.webp" },
//   { name: "womens-shoes", label: "womens-shoes", img: "./assets/e4.webp" },
// ];

// const categories4 = [
//   { name: "mens-watches", label: "mens-watches", img: "./assets/mobileC.jpeg" },
//   { name: "mens-shirts", label: "mens-shirts", img: "./assets/mobileE.jpeg" },
//   { name: "mens-shoes", label: "mens-shoes", img: "./assets/e4.webp" },
//   { name: "sunglasses", label: "sunglasses", img: "./assets/e2.webp" },
// ];

// const allCategoryGroups = [categories1, categories2, categories3, categories4];

// function Card() {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="p-3"
//       style={{
//         background: "linear-gradient(to bottom, #cce5ff, #cce5ff)",
//         borderRadius: "0px",
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
//         gap: "1rem",
//       }}
//     >
//       {allCategoryGroups.map((group, index) => (
//         <div className="card shadow-sm h-100" key={index}>
//           <div className="card-body p-3">
//             {/* Title */}
//             <h2 className="fw-bold fs-6 mb-3 text-center text-md-start">
//               Revamp your home in style
//             </h2>

//             {/* Grid */}
//             <div className="row g-2">
//               {group.map((c) => (
//                 <div
//                   key={c.name}
//                   className="col-6 text-center p-2"
//                   onClick={() => navigate(`/productpage/${c.name}`)}
//                   style={{ cursor: "pointer" }}
//                 >
//                   <img
//                     src={c.img}
//                     alt={c.label}
//                     className="img-fluid rounded mb-1"
//                     style={{
//                       height: "80px",
//                       width: "100%",
//                       objectFit: "contain",
//                     }}
//                   />
//                   <p className="small mb-0">{c.label}</p>
//                 </div>
//               ))}
//             </div>

//             {/* Explore all link */}
//             <div className="mt-3 text-center">
//               <a
//                 href="#"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   navigate("/products");
//                 }}
//                 className="text-primary text-decoration-none small"
//               >
//                 Explore all
//               </a>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Card;


import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useNavigate } from "react-router-dom";

const categories1 = [
  { name: "smartphones", label: "mobiles", img: "./assets/mobileC.jpeg" },
  { name: "laptops", label: "Laptops", img: "./assets/mobileE.jpeg" },
  { name: "fragrances", label: "fragrances", img: "./assets/e2.webp" },
  { name: "groceries", label: "Home Decor", img: "./assets/e4.webp" },
];

const categories2 = [
  { name: "furniture", label: "furniture", img: "./assets/mobileC.jpeg" },
  { name: "womens-bags", label: "womens-bags", img: "./assets/mobileE.jpeg" },
  { name: "home-decoration", label: "home-decoration", img: "./assets/e2.webp" },
  { name: "sunglasses", label: "Home Decor", img: "./assets/e4.webp" },
];

const categories3 = [
  { name: "womens-jewellery", label: "womens-jewellery", img: "./assets/mobileC.jpeg" },
  { name: "tops", label: "tops", img: "./assets/mobileE.jpeg" },
  { name: "womens-dresses", label: "womens-dresses", img: "./assets/e2.webp" },
  { name: "womens-shoes", label: "womens-shoes", img: "./assets/e4.webp" },
];

const categories4 = [
  { name: "mens-watches", label: "mens-watches", img: "./assets/mobileC.jpeg" },
  { name: "mens-shirts", label: "mens-shirts", img: "./assets/mobileE.jpeg" },
  { name: "mens-shoes", label: "mens-shoes", img: "./assets/e4.webp" },
  { name: "sunglasses", label: "sunglasses", img: "./assets/e2.webp" },
];

const allCategoryGroups = [categories1, categories2, categories3, categories4];

function Card() {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid py-3"
      style={{
        background: "linear-gradient(to bottom, #cce5ff, #cce5ff)",
      }}
    >
      <div className="row g-3">
        {allCategoryGroups.map((group, index) => (
          <div className="col-12 col-sm-6 col-lg-3" key={index}>
            <div className="card shadow-sm h-100 w-100">
              <div className="card-body p-3">
                {/* Title */}
                <h2 className="fw-bold fs-6 mb-3 text-center text-md-start">
                  Revamp your home in style
                </h2>

                {/* Grid for categories */}
                <div className="row g-2">
                  {group.map((c) => (
                    <div
                      key={c.name}
                      className="col-6 text-center p-2"
                      onClick={() => navigate(`/productpage/${c.name}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={c.img}
                        alt={c.label}
                        className="img-fluid rounded mb-1"
                        style={{
                          height: "80px",
                          width: "100%",
                          objectFit: "contain",
                        }}
                      />
                      <p className="small mb-0">{c.label}</p>
                    </div>
                  ))}
                </div>

                {/* Explore all link */}
                <div className="mt-3 text-center">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/products");
                    }}
                    className="text-primary text-decoration-none small"
                  >
                    Explore all
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
