import { Routes, Route, useLocation } from "react-router-dom";
import Home from "../pages/Home";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import FindLawyer from "../pages/FindLawyer";
import LoginPage from "../auth/login";
import LawyerRegisterPage from "../auth/signup";
import LawyerDashboard from "../pages/LawyerDashboard";

const RoutesComponent: React.FC = () => {
    const location = useLocation();
    const showHeaderFooter = location.pathname !== "/login" && location.pathname !== "/signup";


    return (
        <>
            {showHeaderFooter && <Header />}
            <div>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/findlawyers" element={<FindLawyer />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<LawyerRegisterPage/>} />
                    <Route path="/dashboard" element={<LawyerDashboard/>} />
                </Routes>
            </div>
            {showHeaderFooter && <Footer />}
        </>
    );
};

export default RoutesComponent;