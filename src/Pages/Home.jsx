import React from "react";
import Card from "./Card";
import CategoryRow from "../CategoryRow";
import HeroCarousel from "../HeroCarousel";


function Home(){
    return(
        <>
         <div className="flex justify-center items-center h-screen bg-gray-100">
          <HeroCarousel/>
      <Card />
      <div style={{ padding: "0px" ,marginTop:"20px"}}>
      {/* All Products Row */}
   

<CategoryRow
  category={["motorcycle", "sports-accessories"]}
  title="Bikes and sports Accessories for men"
/>

 <CategoryRow
  category={["womens-dresses", "womens-bags"]}
  title="Jewellery & Bags Deals for women"
/>



      {/* Category-specific Rows */}
      {/* <CategoryRow category="smartphones" title="Smartphones" /> */}
      {/* <CategoryRow category="laptops" title="Laptops" />
      <CategoryRow category="fragrances" title="Fragrances" /> */}
      {/* <CategoryRow category="furniture" title="furniture" /> */}
    </div>

     

    </div>
        </>
    )
}

export default Home

