import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Carousel from "./components/Carosoul";

import Navbar from "./components/Navbar";
import AboutUs from "./components/aboutUs";
import Counter from "./components/counter";
import WhyChooseUs from "./components/whyChooseUs";
import ServicesSection from "./components/Services";
import ImportantLinks from "./components/ImportantLink";
import VillageAchievements from "./components/VillageAchivement";
import GridComponent from "./components/gridComponent";
import InformationBoard from "./components/important";
import FAQ from "./components/faq";
import Footer from "./components/footer";

function App() {
    return (
        <div className="App">
            <Navbar />
            <Carousel />
            <AboutUs />
            <Counter />
            <ServicesSection />
            <ImportantLinks />
            <WhyChooseUs />
            <VillageAchievements />
            <GridComponent />
            <InformationBoard />
            <FAQ />
            <Footer />
        </div>
    );
}

export default App;
