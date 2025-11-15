import { useState } from "react";
import { Link } from "react-router-dom";
import { menuItems } from "./config/constants";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "../../../Redux/store";

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const isSidebarOpen = useSelector((state: RootState) => state.sidebar.isOpen);

  const toggleMenu = (index: number) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <motion.div
          key="sidebar"
          initial={{ x: -300, opacity: 0 }} // Sidebar starts off-screen
          animate={{ x: 0, opacity: 1 }} // Slides in smoothly
          exit={{ x: -300, opacity: 1 }} // Slides out smoothly
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="bg-primary dark:bg-secondary text-white min-h-screen flex flex-col shadow-lg w-80 fixed top-0 left-0 h-full z-50"
        >
          <div className="p-5 flex flex-col overflow-y-auto max-h-screen">
            <div className="flex justify-between items-center">
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                className="text-4xl mb-6 dark:text-primary text-secondary font-wrongDelivery"
              >
                PC STORE
              </motion.h2>
            </div>
            <hr className="border-gray-700" />
            <ul className="space-y-2 mt-4">
              {menuItems.map((item, index) => (
                <li key={index}>
                  {item.subItems ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full p-2 rounded hover:bg-primary hover:text-secondary"
                        onClick={() => toggleMenu(index)}
                      >
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="flex items-center space-x-2"
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.title}</span>
                        </motion.div>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            openMenu === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openMenu === index && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="pl-6 mt-1 space-y-1"
                          >
                            {item.subItems.map((subItem, subIndex) => (
                              <motion.li
                                key={subIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.3,
                                  ease: "easeOut",
                                  delay: subIndex * 0.1,
                                }}
                              >
                                <Link
                                  to={subItem.link}
                                  className="block p-2 text-gray-300 rounded hover:bg-primary hover:text-secondary"
                                >
                                  {subItem.title}
                                </Link>
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link to={item.link}>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="flex items-center space-x-2 p-2 rounded hover:bg-primary hover:text-secondary"
                      >
                        <item.icon className="w-5 h-5" />
                        <span>{item.title}</span>
                      </motion.div>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <motion.div
            className="mt-auto pt-4 border-t border-gray-700 p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.8 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 1 }}
              className="text-xs text-center text-gray-500"
            >
              © 2025 Apps SDK. All rights reserved.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 1.2 }}
              href="https://github.com/md-moniruzzaman01"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center dark:text-primary text-secondary hover:text-blue-300 text-sm mt-2"
            >
              Developed by Moniruzzaman
            </motion.a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
