import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import React from "react";
import AboutUs from "./components/aboutUs";
import CounterSection from "./components/counter";
import WhyChooseUs from "./components/whyChooseUs";
import "./style.css";

function App() {
  return (
    <>
      <Navbar />

      <AboutUs />

      <CounterSection />

      <WhyChooseUs />
    </>
  );
}

export default App;
