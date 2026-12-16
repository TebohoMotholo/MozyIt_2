import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap missing">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old or mistyped. These should get you where you were going:</p>
      <ul>
        <li><Link to="/services">Business services</Link></li>
        <li><Link to="/community">Community services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </div>
  );
}
