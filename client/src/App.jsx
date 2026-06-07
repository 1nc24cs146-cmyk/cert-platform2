import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EnterpriseSection from './components/EnterpriseSection';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* We will add more routes here later */}
      </Routes>
      <EnterpriseSection />
      <Footer />
    </Router>
  );
}

export default App;
