import { useNavigate } from 'react-router';
import { FaShoppingBag } from 'react-icons/fa';

const Header = () => {
  const navigate = useNavigate();
  const handlelogoClick = () => {
    navigate('/');
  };
  return (
    <header className="w-full bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={handlelogoClick}
        >
          <FaShoppingBag className="text-black text-2xl" />
          <span className="font-bold text-xl text-black">E-Shop</span>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="/" className="text-gray-600 hover:text-gray-900">
            Home
          </a>
          <a href="#products" className="text-gray-600 hover:text-gray-900">
            Products
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
