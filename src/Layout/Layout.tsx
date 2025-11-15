import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Sidebar from '../common/widgets/Sidebar/Sidebar';
import Navbar from '../common/widgets/Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import { RootState } from '../Redux/store';
import bg from '../assets/WeAre/image3.jpg';
import bg2 from '../assets/Service/pattern1.png';
import { getFromLocalStorage } from '../shared/Helpers/local_storage';

const Layout = () => {
  const isSidebarOpen = useSelector((state: RootState) => state.sidebar.isOpen);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Function to update theme state
    const updateTheme = () => {
      const storedTheme = getFromLocalStorage('theme');
      setIsDarkMode(storedTheme === 'dark');
    };

    // Initial load: Set dark mode based on local storage
    updateTheme();

    // Listen for changes in local storage (dark mode toggle) across different tabs/windows
    window.addEventListener('storage', updateTheme);

    // Cleanup listener
    return () => {
      window.removeEventListener('storage', updateTheme);
    };
  }, []);
  console.log('isDarkMode:', isDarkMode);

  return (
    <div
      id="dashboard"
      className="min-h-screen transition-all duration-500"
      style={{
        backgroundImage: `url(${isDarkMode ? bg : bg2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="flex">
        <div
          className={`transition-all duration-300 ${
            isSidebarOpen ? 'w-80' : 'w-0 overflow-hidden'
          }`}
        >
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1">
          <Navbar />
          <div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
