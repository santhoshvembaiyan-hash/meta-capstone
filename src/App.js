import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';

function Menu() {
  return (
    <Layout>
      <div className="page-content">
        <h1>Menu</h1>
        <p>Our delicious offerings.</p>
      </div>
    </Layout>
  );
}

function Reservations() {
  return (
    <Layout>
      <div className="page-content">
        <h1>Reservations</h1>
        <p>Book a table with us.</p>
      </div>
    </Layout>
  );
}

function OrderOnline() {
  return (
    <Layout>
      <div className="page-content">
        <h1>Order Online</h1>
        <p>Order your favorite dishes.</p>
      </div>
    </Layout>
  );
}

function Login() {
  return (
    <Layout>
      <div className="page-content">
        <h1>Login</h1>
        <p>Access your account.</p>
      </div>
    </Layout>
  );
}

function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function Home() {
  return (
    <Layout>
      <Main />
    </Layout>
  );
}

function About() {
  return (
    <Layout>
      <div className="page-content">
        <h1>About Us</h1>
        <p>Learn more about Little Lemon.</p>
      </div>
    </Layout>
  );
}

function Contact() {
  return (
    <Layout>
      <div className="page-content">
        <h1>Contact Us</h1>
        <p>Get in touch with Little Lemon.</p>
      </div>
    </Layout>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/reservations" element={<Reservations />} />
      <Route path="/order" element={<OrderOnline />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}


export default App;
