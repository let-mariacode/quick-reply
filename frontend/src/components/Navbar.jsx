import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Users, User, LogOut } from 'lucide-react';
import NavbarIcon from '../assets/navbar_icon.svg';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Функція завантаження користувача винесена окремо для багаторазового виклику
  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const userData = await userService.getMe();
        setUser(userData);
      } catch (err) {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    loadUser();

    // Додаємо слухача подій для синхронізації стану
    window.addEventListener('storage', loadUser);
    return () => window.removeEventListener('storage', loadUser);
  }, [loadUser, location.pathname]); // Спрацьовує при зміні шляху або події storage

  if (location.pathname === '/login') return null;

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="bg-[#1e1e2d] text-gray-400 py-3 px-10 sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">

        <Link to="/" className="flex items-center gap-3">
          <img src={NavbarIcon} alt="Logo" className="w-6 h-6 object-contain" />
          <span className="text-white text-xl font-playfair tracking-wide">QuickReply</span>
        </Link>

        <div className="flex items-center gap-1">
          {[{ name: 'Home', path: '/', icon: Home },
            { name: 'Templates', path: '/templates', icon: BookOpen },
            { name: 'Friends', path: '/friends', icon: Users },
            { name: 'Profile', path: '/profile', icon: User }
          ].map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium
                  ${isActive ? 'bg-[#2d2d3f] text-[#a89078]' : 'hover:text-white hover:bg-white/5'}`}
              >
                <Icon size={16} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-6 text-sm">
          {user ? (
            <div className="flex items-center gap-6">
              <span className="text-gray-200 font-medium">{user.username}</span>
              <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-red-400">
                <LogOut size={16} />
                <span className="font-bold uppercase text-[10px] tracking-widest">Logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-[#a89078] hover:text-white font-bold">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;