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

import LoginFaq from "./components/loginFaq";
import StaffLogin from "./components/staffLogin";
import WardMembersTable from "./components/wardMemberTable";

import ContactUs from "./components/contactUs";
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
      <LoginFaq />
      <StaffLogin />
      <WardMembersTable />
      <ContactUs />
      <Footer />
    </div>
  );
}

export default App;
