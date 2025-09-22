import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

const Header = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gray-900 text-white text-sm">B</span>
          <span className="text-xl font-extrabold text-gray-900 tracking-tight">BLOG APP</span>
        </Link>
        <button className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-gray-300" onClick={() => setOpen((v) => !v)} aria-label="Toggle Menu">☰</button>
        <nav className={`sm:flex gap-6 ${open ? 'absolute top-16 left-0 right-0 bg-white border-b border-gray-200 grid gap-3 p-4' : 'hidden sm:flex'}`}>
          <NavLink to="/" onClick={() => setOpen(false)} className={({ isActive }) => `text-sm ${isActive ? 'text-gray-900 font-semibold' : 'text-gray-700 hover:text-gray-900'}`}>Home</NavLink>
          <NavLink to="/blogs" onClick={() => setOpen(false)} className={({ isActive }) => `text-sm ${isActive ? 'text-gray-900 font-semibold' : 'text-gray-700 hover:text-gray-900'}`}>Articles</NavLink>
          <a href="#about" className="text-sm text-gray-700 hover:text-gray-900">About</a>
          <a href="#contact" className="text-sm text-gray-700 hover:text-gray-900">Contact</a>
          {user && (
            <NavLink to="/blogs/create" onClick={() => setOpen(false)} className={({ isActive }) => `text-sm ${isActive ? 'text-gray-900 font-semibold' : 'text-gray-700 hover:text-gray-900'}`}>Create</NavLink>
          )}
        </nav>
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <>
              <NavLink to="/profile" className="text-sm text-gray-700 hover:text-gray-900">{user.name}</NavLink>
              <button onClick={handleLogout} className="text-sm text-gray-700 hover:text-gray-900 underline">Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-sm px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50">Login</NavLink>
              <NavLink to="/signup" className="text-sm px-3 py-1.5 rounded-md bg-gray-900 text-white hover:bg-gray-800">Sign Up</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;


