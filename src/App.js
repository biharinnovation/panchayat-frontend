import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Carousel from "./components/Carosoul";

import Navbar from "./components/Navbar";
import AboutUs from "./components/aboutUs";
import Counter from "./components/counter";
import WhyChooseUs from "./components/whyChooseUs";
import Important from "./components/important";
import GridComponent from "./components/gridComponent";
import Faq from "./components/faq";
import Footer from "./components/footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Carousel />
      <AboutUs />
      <WhyChooseUs />
      <Counter />
      <Important />
      <GridComponent />

      <Faq />

      <Footer />
    </div>
  );
}

export default App;
