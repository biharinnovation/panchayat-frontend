import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import PhotoGallery from "./Pages/Gallary";
import VillagePage from "./Pages/Aim";
import { Home } from "./Pages/Home";

import LoginFaq from "./components/loginFaq";
import StaffLogin from "./components/staffLogin";
import WardMembersTable from "./components/wardMemberTable";

import ContactUs from "./components/contactUs";
function App() {
    return (
        <div className="App">
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/aim" element={<VillagePage />} />
                    <Route path="/gallery" element={<PhotoGallery />} />
                    <Route path="/login" element={<LoginFaq />} />
                    <Route path="/staff" element={<StaffLogin />} />
                    <Route path="/ward" element={<WardMembersTable />} />
                    <Route path="/contact" element={<ContactUs />} />
                </Routes>
            </Router>
        </div>
    );
}

export default App;
