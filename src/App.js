
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Header from './components/Header';
import Nav from './components/Nav';
import Main from './components/Main';
import Footer from './components/Footer';

function Home() {
  return <div>
    <Header />
    <Nav />
    <Main />
    <Footer />
  </div>;
}
function About() {
  return <div>About</div>;
}
function Contact() {
  return <div>Contact</div>;
}

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
    
    
    </>
    
  );
}

export default App;
