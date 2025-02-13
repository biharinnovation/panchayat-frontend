import React from "react";
import AboutUs from "../components/aboutUs";
import Counter from "../components/counter";
import WhyChooseUs from "../components/whyChooseUs";
import ServicesSection from "../components/Services";
import ImportantLinks from "../components/ImportantLink";
import VillageAchievements from "../components/VillageAchivement";
import GridComponent from "../components/gridComponent";
import InformationBoard from "../components/important";
import FAQ from "../components/faq";
import Footer from "../components/footer";
import Carousel from "../components/Carosoul";

export const Home = () => {
    return (
        <div>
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
};
