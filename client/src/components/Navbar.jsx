import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User as UserIcon, LogOut, Settings, Search } from 'lucide-react';

const Navbar = () => {
  const [keyword, setKeyword] = useState('');
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/?keyword=${keyword}`);
    } else {
      navigate('/');
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
              ShopHub
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={submitHandler} className="w-full relative">
              <input
                type="text"
                name="q"
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-full py-2 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              />
              <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
          
          <nav className="flex space-x-6 items-center">
            <Link to="/cart" className="text-gray-600 hover:text-indigo-600 flex items-center relative transition-colors p-2 rounded-full hover:bg-indigo-50">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-gray-200">
                {user.isAdmin && (
                  <Link to="/admin" className="text-gray-500 hover:text-indigo-600 flex items-center gap-1 transition-colors p-2 rounded-full hover:bg-indigo-50" title="Admin Dashboard">
                    <Settings className="w-5 h-5" />
                  </Link>
                )}
                <Link to="/profile" className="text-gray-700 font-medium flex items-center gap-2 text-sm bg-gray-50 hover:bg-gray-100 transition-colors px-3 py-1.5 rounded-full border border-gray-100">
                  <UserIcon className="w-4 h-4 text-indigo-500" />
                  {user.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors p-2 rounded-full hover:bg-red-50"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium text-sm px-3 py-2 rounded-md hover:bg-gray-50 transition-colors">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm shadow-sm hover:shadow-md"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
