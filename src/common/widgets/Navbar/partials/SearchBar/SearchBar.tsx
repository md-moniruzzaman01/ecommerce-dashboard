import { FaSearch } from 'react-icons/fa';
import {
  AiOutlineUser,
  AiOutlineHeart,
  AiOutlineShopping,
} from 'react-icons/ai';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const cartItems = useSelector((state: any) => state.cart.cartItems);
const totalCartItems = cartItems.reduce(
  (total: number, item: any) => total + item.quantity,
  0
);
  const wishItems = useSelector((state: any) => state.wish.wishItems);
  const totalWishItems = wishItems.length;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '🌞Good Morning';
    if (hour < 18) return '😄Good Afternoon';
    return 'Good evening 🌅';
  };

  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate('/cart');
  };
  const handleWishlistClick = () => {
    navigate('/wishlist');
  };

  const handleSignInClick = () => {
    navigate('/sign-in');
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 border-b shadow-md px-4 md:px-16">
      <h1 className="text-2xl">{getGreeting()}, Jannatul</h1>

      {/* Search Bar */}
      <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 w-full md:w-1/2">
        <input
          type="text"
          placeholder="Search Products..."
          className="w-full outline-none text-gray-600 placeholder-gray-400"
        />
        <FaSearch className="text-gray-500" />
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6 text-gray-600 relative mt-4 md:mt-0">
        {/* Account */}
        <div
          className="flex items-center space-x-1 cursor-pointer"
          onClick={handleSignInClick}
        >
          <AiOutlineUser size={20} />
          <span className="text-sm">
            Account <span className="text-gray-400">LOGIN</span>
          </span>
        </div>

        {/* Wishlist with Badge */}
        <div className="relative cursor-pointer" onClick={handleWishlistClick}>
          <AiOutlineHeart size={22} />
          {totalWishItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1 rounded-full">
              {totalWishItems}
            </span>
          )}
        </div>

        {/* Cart with Badge */}
        <div className="relative cursor-pointer" onClick={handleCartClick}>
          <AiOutlineShopping size={22} />
          {totalCartItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1 rounded-full">
              {totalCartItems}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
