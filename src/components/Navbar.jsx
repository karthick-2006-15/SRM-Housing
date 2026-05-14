import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? 'text-blue-400 font-semibold'
      : 'hover:text-blue-400 transition-colors';

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-blue-400">
          SRM Housing
        </Link>

        {/* Hamburger - mobile only */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">

          {user ? (
            <>
              {/* Show full nav only when logged in */}
              <NavLink to="/" className={navLinkClasses}>Home</NavLink>
              <NavLink to="/housing" className={navLinkClasses}>Housing</NavLink>
              <NavLink to="/roommates" className={navLinkClasses}>Roommates</NavLink>
              <NavLink to="/requests" className={navLinkClasses}>Requests</NavLink>
              <NavLink to="/chats" className={navLinkClasses}>Chats</NavLink>
              <NavLink to="/add-housing" className="text-green-400 hover:text-green-300">
                + Add Housing
              </NavLink>
              <NavLink to="/add-roommate" className="text-green-400 hover:text-green-300">
                + Add Roommate
              </NavLink>
              <button
                onClick={logout}
                className="bg-red-500/20 text-red-400 px-4 py-1.5 rounded-lg hover:bg-red-500/40 transition-colors">
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Show only Login & Sign Up when not logged in */}
              <NavLink to="/login" className={navLinkClasses}>Login</NavLink>
              <NavLink
                to="/signup"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg transition-colors">
                Sign Up
              </NavLink>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="flex flex-col mt-2 space-y-2 md:hidden">
          {user ? (
            <>
              <NavLink to="/" className={navLinkClasses} onClick={() => setOpen(false)}>Home</NavLink>
              <NavLink to="/housing" className={navLinkClasses} onClick={() => setOpen(false)}>Housing</NavLink>
              <NavLink to="/roommates" className={navLinkClasses} onClick={() => setOpen(false)}>Roommates</NavLink>
              <NavLink to="/requests" className={navLinkClasses} onClick={() => setOpen(false)}>Requests</NavLink>
              <NavLink to="/chats" className={navLinkClasses} onClick={() => setOpen(false)}>Chats</NavLink>
              <NavLink to="/add-housing" className="text-green-400 hover:text-green-300"
                onClick={() => setOpen(false)}>+ Add Housing</NavLink>
              <NavLink to="/add-roommate" className="text-green-400 hover:text-green-300"
                onClick={() => setOpen(false)}>Need Roommate</NavLink>
              <button
                onClick={() => { logout(); setOpen(false); }}
                className="text-red-400 text-left hover:text-red-300">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClasses} onClick={() => setOpen(false)}>Login</NavLink>
              <NavLink to="/signup" className={navLinkClasses} onClick={() => setOpen(false)}>Sign Up</NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}