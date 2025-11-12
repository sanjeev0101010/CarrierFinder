// App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import AboutHeader from "./Components/AboutHeader"; // ✅ import AboutHeader
import HomePage from "./Pages/HomePage";
import AboutUs from "./Pages/About";
import FindJobs from "./Pages/FindJobs";
import Employers from "./Pages/Empolyers";
import Blog from "./Pages/Blog";
import Blog1 from "./Pages/Blog1";
import Login from "./Components/Login";
import Register from "./Components/Register";
import CompanyCardDetails from "./Pages/CompanyCardDetails";
import ScrollToTop from "./Components/ScrollToTop";
import Pricing from "./Pages/Pricing";
import Contact from "./Pages/Contact";
import Sustainability from "./Pages/Sustainablity";
import HumanRights from './Pages/HumanRights'
import SocialImapct from "./Pages/SocialImapct";
import CyberSecurity from "./Pages/CyberSecurity";
import Enviorment from "./Pages/Enviorment"
import Business from "./Pages/Business"
import CandidateDashboard from "./Pages/CandidateDashboard";
import EmployerDashboard from "./Components/Employer-Dashboard";
function App() {
  const location = useLocation();

  // ✅ These routes will show AboutHeader instead of Header
  const aboutHeaderRoutes = ["/About-Us", "/About-Us/Pricing", "/About-Us/Contact-Us", "/About-Us/Sustainability", "/About-Us/Sustainability/Human-Rights", "/About-Us/Sustainability/Social-Impact", "/About-Us/Sustainability/Cyber-Security", "/About-Us/Sustainability/Enviorment", "/About-Us/Sustainability/Business"];

  // ✅ Check which header to show
  const showAboutHeader = aboutHeaderRoutes.includes(location.pathname);

  return (
    <>
    
      <ScrollToTop />

      {/* ✅ Show AboutHeader or Header based on route */}
      {showAboutHeader ? <AboutHeader /> : <Header />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About-Us" element={<AboutUs />} />
        <Route path="/Find-Jobs" element={<FindJobs />} />
        <Route path="/Employers" element={<Employers />} />
        <Route path="/News-Insights" element={<Blog />} />
        <Route path="/News-Insights/Blog-1" element={<Blog1 />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/CompanyCard-Deatils" element={<CompanyCardDetails />} />
        <Route path="/About-Us/Pricing" element={<Pricing />} />
        <Route path="/About-Us/Contact-Us" element={<Contact />} />
        <Route path="/About-Us/Sustainability" element={<Sustainability />} />
        <Route path="/About-Us/Sustainability/Human-Rights" element={<HumanRights />} />
        <Route path="/About-Us/Sustainability/Social-Impact" element={<SocialImapct />} />
        <Route path="/About-Us/Sustainability/Cyber-Security" element={<CyberSecurity />} />
        <Route path="/About-Us/Sustainability/Enviorment" element={<Enviorment />} />
        <Route path="/About-Us/Sustainability/Business" element={<Business />} />
        <Route path="/Candidate-Dashboard" element={<CandidateDashboard />} />
         <Route path="/Employer-Dashboard" element={<EmployerDashboard />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
