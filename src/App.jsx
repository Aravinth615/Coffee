import React, { useEffect } from "react";
import AOS from "aos";
import './index.css'; 
import "aos/dist/aos.css";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Service from "./Components/Services/Service";
import Banner from "./Components/Banner/Banner";
import AppStore from "./Components/AppStore/AppStore";
import Testimonial from "./Components/Testimonial/Testimonial";
import Footer from "./Components/Footer/Footer";

const App = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 700,
      easing: "ease-in",
      delay: 100,
    });
  });

  return (
    <div className="">
      <Navbar />
      <Home />
      <Service />
      <Banner/>
      <AppStore/>
      <Testimonial/>
      <Footer/> 
      
    </div>
  );
};

export default App;