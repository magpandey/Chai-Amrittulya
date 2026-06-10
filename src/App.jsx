import { Routes, Route } from 'react-router-dom';
import TopNavbar from './Components/TopNavbar';
import Navbar from './Components/Navbar';
import HomePage from './Pages/HomePage';
import ContactUsPage from './Pages/ContactUsPage';
import AboutPage from './Pages/AboutUsPage';
import FranchisePage from './Pages/Franchise';
import GalleryPage from './Pages/GalleryPage';
import TestimonialsPage from './Pages/TestimonialsPage';
import ScrollToTop from './Components/ScrollToTop';
function App() {
  return (
    <>
      <TopNavbar />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactUsPage />}/>
        <Route path="/franchise" element={<FranchisePage />}/>
        
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
      </Routes>
    </>
  );
}

export default App;