import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Carousel from "./components/Carosoul";

import Navbar from "./components/Navbar";
import AboutUs from "./components/aboutUs";
import Counter from "./components/counter";

function App() {
    return (
        <div className="App">
            <Navbar />
            <Carousel />
            <AboutUs />

            <Counter />
        </div>
    );
}

export default App;
