import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import PlaySchool from "./pages/PlaySchool";
import StudyMaterial from "./pages/StudyMaterial";
import Marketing from "./pages/Marketing";
import HRServices from "./pages/HRServices";
import BusinessConsulting from "./pages/BusinessConsulting";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";
import RefundPolicy from "./pages/RefundPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Pricing from "./pages/Pricing";
import Enquiry from "./pages/Enquiry";
import FacultyRegistration from "./pages/FacultyRegistration";
import FacultyPayment from "./pages/FacultyPayment";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play-school" element={<PlaySchool />} />
          <Route path="/study-material" element={<StudyMaterial />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/hr-services" element={<HRServices />} />
          <Route path="/business-consulting" element={<BusinessConsulting />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/enquiry/faculty-registration" element={<FacultyRegistration />} />
          <Route path="/faculty-payment" element={<FacultyPayment />} />
          <Route path="/enquiry/:type" element={<Enquiry />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
