import { useState } from 'react';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Shop');
  
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Shop', href: '/' },
    { name: 'Deals', href: '/deals' },
    { name: 'New Arrivals', href: '/new-arrivals' },
  ];

  const handleCartClick = () => {
    navigate('/cart');
  };

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-1.5 font-bold text-lg">
              <ShoppingCart className="w-6 h-6 text-[#FF8C00]" />
              <span className="text-[#FF8C00]">Dravya</span><span className="text-black">Cart</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`text-sm font-medium transition-colors pb-2 border-b-2 ${
                  activeLink === link.name 
                    ? 'text-[#001F3F] border-[#FF8C00]' 
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side - Search + Icons */}
          <div className="flex items-center gap-4 ml-auto">
            
            {/* Search Bar */}
            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-2 w-64 focus-within:bg-gray-50 transition-colors group">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search DravyaCart..."
                className="bg-transparent outline-none text-sm flex-1 placeholder-gray-500 text-gray-700"
              />
            </div>

            {/* Cart Icon - Now navigates to /cart */}
            <button 
              onClick={handleCartClick}
              className="relative p-2 hover:text-[#FF8C00] transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute -top-2 -right-2 bg-[#FF8C00] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                3
              </span>
            </button>

            {/* User Icon */}
            <button className="p-2 hover:text-[#FF8C00] transition-colors">
              <User className="w-5 h-5 text-gray-700" />
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMenuOpen(false);
                }}
                className={`text-lg font-medium py-2 ${activeLink === link.name ? 'text-[#FF8C00]' : 'text-gray-700'}`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
