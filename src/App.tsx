import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Trainer from './components/Trainer';
import Courses from './components/Courses';
import Workshops from './components/Workshops';
import Testimonials from './components/Testimonials';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';

function LandingPage() {
  return (
    <div className="min-h-screen selection:bg-brand-cyan selection:text-brand-dark" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Trainer />
        <Courses />
        <Workshops />
        <Testimonials />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
