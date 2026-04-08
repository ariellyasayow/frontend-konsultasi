import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6">
      <Link to="/login" className="hover:underline">Login</Link>
      <Link to="/dashboard" className="hover:underline">Dashboard</Link>
      <Link to="/booking" className="hover:underline">Booking</Link>
    </nav>
  );
}
