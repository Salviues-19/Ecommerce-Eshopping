// import React from "react";
// import ProductCard from './ProductCard'
// import { useState, useEffect } from "react";

// function CategoryRow({category, title}){

//     const[products, setProducts] = useState([])
//     const[draggingIndex, setDraggingIndex] = useState(null)

//     // useEffect will trigger everytime category changes
//     useEffect(()=>{
//         fetch(`https://fakestoreapi.com/products/category/${category}`)
//         .then((res)=>res.json())
//         .then((data)=> setProducts(data))
//         .catch(console.error)
//     },[category])

//     // 2. Drag operation method
//     const onDragStart = (e, sourceIndex)=>{
//         //default browser object for drag and drop,stores(data,type)
//         e.dataTransfer.setData("text/plain" , String(sourceIndex))
//         // updates draggingIndex
//         setDraggingIndex(sourceIndex)

//     }

//     // 3.Dragover
//     const onDragOver = (e, targetIndex) =>{
//         e.preventDefault();
//     }

//     // 4.onDrop
//   const onDrop = (e, targetIndex) => {
//   e.preventDefault();
//   const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//   if (isNaN(sourceIndex)) return;
//   if (sourceIndex === targetIndex) {
//     setDraggingIndex(null);
//     return;
//   }
//   const next = Array.from(products);
//   const [moved] = next.splice(sourceIndex, 1);
//   next.splice(targetIndex, 0, moved);
//   setProducts(next);
//   setDraggingIndex(null);
// };

// // 5.onContainerDrop
// const onContainerDrop = (e) => {
//   e.preventDefault();
//   const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//   if (isNaN(sourceIndex)) return;
//   const next = Array.from(products);
//   const [moved] = next.splice(sourceIndex, 1);
//   next.push(moved);
//   setProducts(next);
//   setDraggingIndex(null);
// };

//  const scrollLeft = () => {
//     document.getElementById(category).scrollBy({ left: -300, behavior: "smooth" });
//   };

//    const scrollRight = () => {
//     document.getElementById(category).scrollBy({ left: 300, behavior: "smooth" });
//   };

//     return(
//         <>

//         <div className="mb-4">
//       {/* Row Header */}
//       <div className="d-flex justify-content-between align-items-center mb-2">
//         <h5 className="mb-0">{title}</h5>
//         {/* <a href="" className="text-primary">See all offers</a> */}
//       </div>

//       {/* Scroll Buttons */}
//       <div className="position-relative">
//         <button
//           className="btn btn-light position-absolute start-0 top-50 translate-middle-y shadow"
//           style={{ zIndex: 10 }}
//           onClick={scrollLeft}
//         >
//           ‹
//         </button>

//        <div
//   id={category}
//   className="category-row d-flex gap-3 overflow-auto"
//   style={{
//     flexWrap: "nowrap",   // ✅ keep products in one row
//     overflowX: "auto",    // ✅ enable horizontal scroll
//     overflowY: "hidden",    // ✅ hide vertical scroll
//      border: "2px solid red"   
//   }}
//   onDragOver={(e) => e.preventDefault()}
//   onDrop={onContainerDrop}
// >
//           {products.map((p, i) => (
//             <ProductCard
//               key={p.id}
//               product={p}
//               index={i}
//               onDragStart={onDragStart}
//               onDragOver={onDragOver}
//               onDrop={onDrop}
//               draggingIndex={draggingIndex}
//             />
//           ))}
//         </div>

//         <button
//           className="btn btn-light position-absolute end-0 top-50 translate-middle-y shadow"
//           style={{ zIndex: 10 }}
//           onClick={scrollRight}
//         >
//           ›
//         </button>
//       </div>
//     </div>
           
//         </>
//     )
// }

// export default CategoryRow

//before
// import React, { useEffect, useState } from "react";
// import ProductCard from "./ProductCard";


// export default function CategoryRow({ category, title }) {
//   const [products, setProducts] = useState([]);
//   const [draggingIndex, setDraggingIndex] = useState(null);

//   // Fetch products from DummyJSON
// useEffect(() => {
//   const categories = Array.isArray(category) ? category : [category];

//   Promise.all(
//     categories.map((cat) =>
//       fetch(`https://dummyjson.com/products/category/${cat}`)
//         .then((res) => res.json())
//     )
//   )
//     .then((results) => {
//       // merge all products from multiple categories safely
//       const mergedProducts = results.flatMap((r) => r.products || []);
//       setProducts(mergedProducts);
//     })
//     .catch((err) => console.error(err));
// }, [category]);


//   // Drag-and-drop handlers
//   const onDragStart = (e, sourceIndex) => {
//     e.dataTransfer.setData("text/plain", String(sourceIndex));
//     setDraggingIndex(sourceIndex);
//   };

//   const onDragOver = (e) => e.preventDefault();

//   const onDrop = (e, targetIndex) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex) || sourceIndex === targetIndex) {
//       setDraggingIndex(null);
//       return;
//     }
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.splice(targetIndex, 0, moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };

//   const onContainerDrop = (e) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex)) return;
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.push(moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };

//   // Horizontal scroll buttons
//   const scrollLeft = () => {
//     const container = document.getElementById(category || "jewelery");
//     if (container) container.scrollBy({ left: -300, behavior: "smooth" });
//   };

//   const scrollRight = () => {
//     const container = document.getElementById(category || "jewelery");
//     if (container) container.scrollBy({ left: 300, behavior: "smooth" });
//   };

//   return (
//     <div style={{ marginBottom: "20px",  }}>
//       {/* Row Header */}
//       <div style={{ display: "flex",backdropFilter: "blur(4px)", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
//         <h5>{title}</h5>
//       </div>

//       {/* Scroll Buttons & Products */}
//       <div style={{ position: "relative" }}>
//         <button
//           onClick={scrollLeft}
//           style={{ position: "absolute",backdropFilter: "blur(4px)",color:"white", cursor: "pointer", border: "none",height: "40px", width: "40px",fontSize: "20px",  background: "rgba(0,0,0,0.3)",  left: 0, top: "50%", transform: "translateY(-50%)", zIndex: 10 }}
//         >
//           ‹
//         </button>

//        <div id={category || "all-products"}
//   className="category-row d-flex gap-3 flex-nowrap" 
//   onDragOver={onDragOver}
//   onDrop={onContainerDrop}
//   style={{ backgroundColor: "#b0def5ff", padding: "1rem", borderRadius: "10px" }}
// >
//           {products.map((product, index) => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               index={index}
//               onDragStart={onDragStart}
//               onDragOver={onDragOver}
//               onDrop={onDrop}
//               draggingIndex={draggingIndex}
//             />
//           ))}
//         </div>

//         <button
//           onClick={scrollRight}
//           style={{ position: "absolute",backdropFilter: "blur(4px)", cursor: "pointer",fontSize: "20px", height: "40px", right: 0, width: "40px", color: "#fff", border: "none",  background: "rgba(0,0,0,0.3)", top: "50%", transform: "translateY(-50%)", zIndex: 10 }}
//         >
//           ›
//         </button>
//       </div>
//     </div>
//   );
// }


//after

// src/components/CategoryRow.jsx
// import React, { useEffect, useState, useRef } from "react";
// import ProductCard from "./ProductCard";

// export default function CategoryRow({ category, title }) {
//   const [products, setProducts] = useState([]);
//   const [draggingIndex, setDraggingIndex] = useState(null);
//   const containerRef = useRef(null); // <-- useRef instead of getElementById

//   // Fetch (supports string or array)
//   useEffect(() => {
//     const cats = Array.isArray(category) ? category : [category];
//     Promise.all(
//       cats.map((cat) =>
//         fetch(`https://dummyjson.com/products/category/${cat}`).then((r) =>
//           r.json()
//         )
//       )
//     )
//       .then((results) => {
//         // dummyjson returns { products: [...] } — flatten safely
//         const merged = results.flatMap((r) => r.products || r);
//         setProducts(merged);
//       })
//       .catch((err) => console.error("CategoryRow fetch error:", err));
//   }, [category]);

//   // Drag handlers (same logic you had)
//   const onDragStart = (e, sourceIndex) => {
//     e.dataTransfer.setData("text/plain", String(sourceIndex));
//     setDraggingIndex(sourceIndex);
//   };
//   const onDragOver = (e) => e.preventDefault();
//   const onDrop = (e, targetIndex) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex) || sourceIndex === targetIndex) {
//       setDraggingIndex(null);
//       return;
//     }
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.splice(targetIndex, 0, moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };
//   const onContainerDrop = (e) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex)) return;
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.push(moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };

//   // Scroll using the ref
//   const SCROLL_AMOUNT = 300;
//   const scrollLeft = () => {
//     const el = containerRef.current;
//     if (!el) return;
//     el.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
//   };
//   const scrollRight = () => {
//     const el = containerRef.current;
//     if (!el) return;
//     el.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
//   };

//   // debug helper (use in console if needed)
//   // console.log(containerRef.current?.scrollWidth, containerRef.current?.clientWidth)

//   return (
//     <div style={{ marginBottom: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
//         <h5>{title}</h5>
//       </div>

//       <div style={{ position: "relative" }}>
//         <button
//           onClick={scrollLeft}
//           aria-label="scroll-left"
//           style={{
//             position: "absolute",
//             left: 6,
//             top: "50%",
//             transform: "translateY(-50%)",
//             zIndex: 30,
//             width: 40,
//             height: 40,
//             border: "none",
//             cursor: "pointer",
//             background: "rgba(0,0,0,0.35)",
//             color: "#fff",
//             borderRadius: "6px",
//             pointerEvents: "auto",
//           }}
//         >
//           ‹
//         </button>

//         {/* containerRef used here */}
//         <div
//           ref={containerRef}
//           className="category-row"
//           onDragOver={onDragOver}
//           onDrop={onContainerDrop}
//           style={{
//             display: "flex",
//             gap: "1rem",
//             padding: "1rem",
//             borderRadius: "10px",
//             // Important overflow rules:
//             overflowX: "auto",
//             overflowY: "hidden",
//             scrollBehavior: "smooth",
//             WebkitOverflowScrolling: "touch",
//             alignItems: "flex-start", // prevents vertical shifting
//           }}
//         >
//           {products.map((product, index) => (
//             // wrapper handles drag events so ProductCard can remain simple
//             <div
//               key={product.id}
//               draggable
//               onDragStart={(e) => onDragStart(e, index)}
//               onDragOver={onDragOver}
//               onDrop={(e) => onDrop(e, index)}
//               style={{ flex: "0 0 auto" /* keeps item width from shrinking */ }}
//             >
//               <ProductCard
//                 product={product}
//                 index={index}
//                 // you can still pass props if ProductCard uses them
//                 draggingIndex={draggingIndex}
//               />
//             </div>
//           ))}
//         </div>

//         <button
//           onClick={scrollRight}
//           aria-label="scroll-right"
//           style={{
//             position: "absolute",
//             right: 6,
//             top: "50%",
//             transform: "translateY(-50%)",
//             zIndex: 30,
//             width: 40,
//             height: 40,
//             border: "none",
//             cursor: "pointer",
//             background: "rgba(0,0,0,0.35)",
//             color: "#fff",
//             borderRadius: "6px",
//             pointerEvents: "auto",
//           }}
//         >
//           ›
//         </button>
//       </div>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import ProductCard from "./ProductCard";

// export default function CategoryRow({ category, title }) {
//   const [products, setProducts] = useState([]);
//   const [draggingIndex, setDraggingIndex] = useState(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       let allProducts = [];
//       for (let cat of category) {
//         const res = await fetch(
//           `https://fakestoreapi.com/products/category/${cat}`
//         );
//         const data = await res.json();
//         allProducts = [...allProducts, ...data];
//       }
//       setProducts(allProducts);
//     };
//     fetchProducts();
//   }, [category]);

//   const onDragStart = (e, index) => {
//     setDraggingIndex(index);
//     e.dataTransfer.setData("text/plain", index);
//   };

//   const onDrop = (e, targetIndex) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex) || sourceIndex === targetIndex) return;

//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.splice(targetIndex, 0, moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };

//   const onDragOver = (e) => e.preventDefault();

//   return (
//     <div className="mb-4">
//       <h5>{title}</h5>
//       <div className="d-flex flex-row overflow-auto">
//         {products.map((product, index) => (
//           <div
//             key={product.id}
//             draggable
//             onDragStart={(e) => onDragStart(e, index)}
//             onDragOver={onDragOver}
//             onDrop={(e) => onDrop(e, index)}
//           >
//             <ProductCard product={product} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// import React, { useEffect, useState, useRef } from "react";
// import ProductCard from "./ProductCard";

// export default function CategoryRow({ category, title }) {
//   const [products, setProducts] = useState([]);
//   const [draggingIndex, setDraggingIndex] = useState(null);
//   const containerRef = useRef(null);

//   // Fetch (supports string or array)
//   useEffect(() => {
//     const cats = Array.isArray(category) ? category : [category];
//     Promise.all(
//       cats.map((cat) =>
//         fetch(`https://dummyjson.com/products/category/${cat}`).then((r) =>
//           r.json()
//         )
//       )
//     )
//       .then((results) => {
//         const merged = results.flatMap((r) => r.products || r);
//         setProducts(merged);
//       })
//       .catch((err) => console.error("CategoryRow fetch error:", err));
//   }, [category]);

//   // Drag handlers
//   const onDragStart = (e, sourceIndex) => {
//     e.dataTransfer.setData("text/plain", String(sourceIndex));
//     setDraggingIndex(sourceIndex);
//   };
//   const onDragOver = (e) => e.preventDefault();
//   const onDrop = (e, targetIndex) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex) || sourceIndex === targetIndex) {
//       setDraggingIndex(null);
//       return;
//     }
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.splice(targetIndex, 0, moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };
//   const onContainerDrop = (e) => {
//     e.preventDefault();
//     const sourceIndex = Number(e.dataTransfer.getData("text/plain"));
//     if (isNaN(sourceIndex)) return;
//     const next = Array.from(products);
//     const [moved] = next.splice(sourceIndex, 1);
//     next.push(moved);
//     setProducts(next);
//     setDraggingIndex(null);
//   };

//   // Scroll buttons
//   const SCROLL_AMOUNT = 300;
//   const scrollLeft = () => {
//     const el = containerRef.current;
//     if (!el) return;
//     el.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
//   };
//   const scrollRight = () => {
//     const el = containerRef.current;
//     if (!el) return;
//     el.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
//   };

//   return (
//     <div style={{ marginBottom: "20px" }}>
//       {/* Title */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: "10px",
//           padding: "0 0.5rem",
//         }}
//       >
//         <h5 className="m-0">{title}</h5>
//       </div>

//       <div style={{ position: "relative" }}>
//         {/* Scroll left button - hide on mobile */}
//         <button
//           onClick={scrollLeft}
//           aria-label="scroll-left"
//           className="scroll-btn scroll-btn-left"
//         >
//           ‹
//         </button>

//         {/* Scrollable row */}
//         <div
//           ref={containerRef}
//           className="category-row"
//           onDragOver={onDragOver}
//           onDrop={onContainerDrop}
//           style={{
//             display: "flex",
//             gap: "0.75rem",
//             padding: "0.75rem 0.5rem",
//             overflowX: "auto",
//             overflowY: "hidden",
//             scrollBehavior: "smooth",
//             WebkitOverflowScrolling: "touch",
//             alignItems: "flex-start",
//           }}
//         >
//           {products.map((product, index) => (
//             <div
//               key={product.id}
//               draggable
//               onDragStart={(e) => onDragStart(e, index)}
//               onDragOver={onDragOver}
//               onDrop={(e) => onDrop(e, index)}
//               style={{
//                 flex: "0 0 auto",
//                 minWidth: "180px", // keeps a good size on mobile
//                 maxWidth: "220px",
//               }}
//             >
//               <ProductCard
//                 product={product}
//                 index={index}
//                 draggingIndex={draggingIndex}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Scroll right button - hide on mobile */}
//         <button
//           onClick={scrollRight}
//           aria-label="scroll-right"
//           className="scroll-btn scroll-btn-right"
//         >
//           ›
//         </button>

//         {/* Styles for scroll buttons */}
//         <style>
//           {`
//             .scroll-btn {
//               position: absolute;
//               top: 50%;
//               transform: translateY(-50%);
//               z-index: 30;
//               width: 36px;
//               height: 36px;
//               border: none;
//               cursor: pointer;
//               background: rgba(0, 0, 0, 0.35);
//               color: #fff;
//               border-radius: 50%;
//               display: none;
//             }
//             .scroll-btn-left { left: 6px; }
//             .scroll-btn-right { right: 6px; }

//             /* Show buttons only on larger screens */
//             @media (min-width: 768px) {
//               .scroll-btn {
//                 display: flex;
//                 align-items: center;
//                 justify-content: center;
//               }
//             }
//           `}
//         </style>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState, useRef } from "react";
import ProductCard from "./ProductCard";

export default function CategoryRow({ category, title }) {
  const [products, setProducts] = useState([]);
  const containerRef = useRef(null);

  // Fetch data
  useEffect(() => {
    const cats = Array.isArray(category) ? category : [category];
    Promise.all(
      cats.map((cat) =>
        fetch(`https://dummyjson.com/products/category/${cat}`).then((r) => r.json())
      )
    )
      .then((results) => {
        const merged = results.flatMap((r) => r.products || r);
        setProducts(merged);
      })
      .catch((err) => console.error("CategoryRow fetch error:", err));
  }, [category]);

  // Scroll logic: move by container width (like Amazon)
  const scroll = (direction) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.9; // move 90% of visible width
    el.scrollBy({ left: direction === "right" ? scrollAmount : -scrollAmount, behavior: "smooth" });
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      {/* Title Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
          padding: "0 1rem",
        }}
      >
        <h5 className="m-0">{title}</h5>
      </div>

      <div style={{ position: "relative" }}>
        {/* Left Button */}
        <button onClick={() => scroll("left")} className="carousel-btn left">
          ‹
        </button>

        {/* Scrollable Row */}
        <div
          ref={containerRef}
          className="category-row"
          style={{
            display: "flex",
            gap: "1rem",
            overflowX: "auto",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none", // Firefox hide scrollbar
            padding: "0.5rem 2.5rem",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card-wrapper"
              style={{
                flex: "0 0 calc(20% - 1rem)", // 5 cards per view on desktop
                minWidth: "180px", // fallback for small screens
                scrollSnapAlign: "start",
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button onClick={() => scroll("right")} className="carousel-btn right">
          ›
        </button>

        {/* Styles */}
        <style>{`
          .category-row::-webkit-scrollbar { display: none; }

          .carousel-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            z-index: 50;
            width: 40px;
            height: 80px;
            border: none;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.9);
            color: #000;
            font-size: 2rem;
            border-radius: 4px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .carousel-btn.left { left: 0; }
          .carousel-btn.right { right: 0; }

          /* RESPONSIVE BEHAVIOR */
          @media (max-width: 768px) {
            .product-card-wrapper {
              flex: 0 0 80%; /* show 1 card at a time on mobile */
            }
            .carousel-btn {
              width: 36px;
              height: 60px;
              font-size: 1.5rem;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
