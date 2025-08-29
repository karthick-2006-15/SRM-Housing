import { Link, NavLink } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, signInGoogle, signOutGoogle } from "../assets/lib/firebase";

export default function Navbar() {
  const [user] = useAuthState(auth);

  const linkClass = ({ isActive }) =>
    "px-3 py-2 rounded-md text-sm font-medium " +
    (isActive ? "bg-blue-600 text-white" : "text-blue-700 hover:bg-blue-100");

  return (
    <header className="bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-extrabold text-blue-700">SRM Housing</Link>
        <nav className="flex gap-2">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/listings" className={linkClass}>Listings</NavLink>
          <NavLink to="/post" className={linkClass}>Post</NavLink>
          <NavLink to="/roommates" className={linkClass}>Roommates</NavLink>
        </nav>
        <div>
          {user ? (
            <button onClick={signOutGoogle} className="px-3 py-2 bg-gray-900 text-white rounded-md">Sign out</button>
          ) : (
            <button onClick={signInGoogle} className="px-3 py-2 bg-blue-600 text-white rounded-md">Sign in</button>
          )}
        </div>
      </div>
    </header>
  );
}
