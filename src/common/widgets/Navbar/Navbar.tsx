import { useState, useEffect } from 'react';
import { Moon, Sun, Search, User, AlignJustify } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../../../Redux/features/Slice/SidebarSlice/sidebarSlice';

const getFromLocalStorage = (key: string) => localStorage.getItem(key);
const setToLocalStorage = (key: string, value: string) =>
  localStorage.setItem(key, value);

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const root = document.getElementById('dashboard');
    const storedTheme = getFromLocalStorage('theme');

    if (root) {
      if (storedTheme === 'dark') {
        setIsDarkMode(true);
        root.classList.add('dark');
      } else {
        setIsDarkMode(false);
        root.classList.remove('dark');
        root.classList.add('light');
      }
    }
  }, []);

  // const toggleDarkMode = () => {
  //   const root = document.getElementById('dashboard');
  //   if (root) {
  //     if (isDarkMode) {
  //       root.classList.remove('dark');
  //       root.classList.add('light');
  //       setToLocalStorage('theme', 'light');
  //       setIsDarkMode(false);
  //     } else {
  //       root.classList.remove('light');
  //       root.classList.add('dark');
  //       setToLocalStorage('theme', 'dark');
  //       setIsDarkMode(true);
  //     }
  //   }
  // };

  const toggleDarkMode = () => {
    const root = document.getElementById('dashboard');
    if (root) {
      if (isDarkMode) {
        root.classList.remove('dark');
        root.classList.add('light');
        setToLocalStorage('theme', 'light');
      } else {
        root.classList.remove('light');
        root.classList.add('dark');
        setToLocalStorage('theme', 'dark');
      }
      setIsDarkMode(!isDarkMode);
      window.dispatchEvent(new Event('storage'));
    }
  };

  return (
    <nav className="relative bg-white shadow-md dark:bg-secondary px-3 py-5">
      <div className="w-full px-4 mx-auto flex items-center justify-between">
        {/* Search Bar on the Left */}
        <div className="flex items-center gap-4">
          <div>
            <button
              className="mt-2 dark:text-white  text-primary
               "
              onClick={() => dispatch(toggleSidebar())}
            >
              <AlignJustify />
            </button>
          </div>
          <div className="flex items-center bg-gray-100 dark:bg-[#282828] border  dark:border-gray-600 rounded-full w-96 px-4 py-1  hover:shadow-lg transition duration-300">
            <input
              type="text"
              placeholder="Search for the truth"
              className="bg-transparent outline-none text-gray-900 dark:text-gray-200 w-full placeholder-gray-500 dark:placeholder-gray-400 px-2"
            />
            <button className="  p-2  transition duration-300">
              <Search className="text-gray-600 dark:text-gray-300 " />
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4 text-primary">
          <div
            onClick={toggleDarkMode}
            className="flex items-center justify-center gap-2 p-2 rounded-full transition-transform hover:scale-105 focus:ring-4 bg-white border border-secondary dark:bg-white/20 dark:border dark:border-primary cursor-pointer"
          >
            {isDarkMode ? (
              <Sun className="text-yellow-300 w-6 h-6 animate-pulse" />
            ) : (
              <Moon className="text-blue-700 w-6 h-6 animate-pulse" />
            )}
          </div>
          <div className=" p-2 rounded-full transition-transform hover:scale-105 focus:ring-4 bg-white border border-secondary dark:bg-white/20 dark:border dark:border-primary cursor-pointer ">
            <User />
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">Support +880 1946234522</p>
            <p className="text-sm text-gray-500">Email: support@hoco.com.bd</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
