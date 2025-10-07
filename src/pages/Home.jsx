import React from "react";
import Hero from "./Home/Hero/Hero";
import Newarrivals from "./Home/NewArrival/Newarrivals";
import Offers from "./Home/Offers/Offers";
import Navbar from "./Home/Navbar/Navbar";
function Home() {
  return (
    <div>
      <Hero />
      <Newarrivals />
      <Offers />
    </div>
  );
}

export default Home;
