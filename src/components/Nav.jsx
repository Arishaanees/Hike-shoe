import React, { useState,} from 'react';
// import { ThemeContext } from '../context/ThemeContext';
import { headerLogo} from '../assets/images';
import { hamburger } from '../assets/icons';
import { navLinks } from '../constants/index';

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='padding-x py-8 absolute z-10 w-full'>
      <nav className='flex justify-between items-center max-w-screen-xl mx-auto'>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" className="w-44 h-14">
  <path d="M10 50 L35 15 L60 50 L85 30 L110 50" stroke="#0ea5e9" strokeWidth="5" fill="none" strokeLinecap="round"/>
</svg>
        {/* Desktop */}
        <div className='hidden lg:flex items-center gap-6'>
          <ul className='flex space-x-6'>
            {/* {navLinks.map(item => (
              <li key={item.label}>
                <a href={item.href} className='text-gray-700  dark:text-white font-semibold hover:text-blue-600'>
                  {item.label}
                </a>
              </li>
            ))} */}
            {navLinks.map(item => (
             <li key={item.label}>
               <a
              href={item.href}
             className="text-gray-700 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
            {item.label}
            </a>
           </li>
            ))}

          </ul>
        </div>
        {/* Mobile */}
        <div className='flex lg:hidden items-center gap-4'>
          
          <img
            src={hamburger}
            alt="menu"
            className="w-6 h-6 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          />
        </div>

        {menuOpen && (
          <div className='lg:hidden absolute top-20 right-0 mt-2 p-4 border border-gray-300 shadow-md bg-white dark:bg-gray-800 w-48'>
            <ul className='space-y-4'>
              
                 {navLinks.map(item => (
              <li key={item.label}>
              <a
          href={item.href}
           className="text-gray-700 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
           {item.label}
          </a>
         </li>
            ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Nav;
