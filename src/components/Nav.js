import {Link} from 'react-router-dom';
export default function Nav() {
    return (
        <nav>
            <h1>Nav</h1>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
        </nav>
    )
}