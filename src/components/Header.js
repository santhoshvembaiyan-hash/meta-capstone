import logo from '../assets/logo.png';
import Nav from './Nav';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <img src={logo} alt="Little Lemon Logo" className="logo" />
        <Nav />
      </div>
    </header>
  );
}
