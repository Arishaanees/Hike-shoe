import { copyrightSign } from "../assets/icons";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  return (
    <footer className='max-container'>
      <div className='flex justify-between items-start gap-20 flex-wrap max-lg:flex-col'>
        <div className='flex flex-col items-start'>
          <a href='/'>
          </a>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" className="w-44 h-14">
  <path d="M10 50 L35 15 L60 50 L85 30 L110 50" stroke="#0ea5e9" strokeWidth="5" fill="none" strokeLinecap="round"/>
  <text x="130" y="48" fontFamily="sans-serif" fontWeight="700" fontSize="28" fill="#0ea5e9">Hike</text>
</svg>

          <p className='mt-6 text-base leading-7 font-montserrat text-white-400 sm:max-w-sm'>
            Shop the latest shoes for the new term at your nearest Nike store. Find your size with ease and earn exciting rewards.
          </p>
          <div className='flex items-center gap-5 mt-8'>
            {socialMedia.map((icon) => (
              <div
                className='flex justify-center items-center w-12 h-12 bg-white rounded-full'
                key={icon.alt}
              >
                <img src={icon.src} alt={icon.alt} width={24} height={24} />
              </div>
            ))}
          </div>
        </div>

        <div className='flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap'>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className='font-montserrat text-2xl leading-normal font-medium mb-6 text-white'>
                {section.title}
              </h4>
              <ul>
                {section.links.map((link) => (
                  <li
                    className='mt-3 font-montserrat text-base leading-normal text-white-400 hover:text-slate-gray'
                    key={link.name}
                  >
                    <a href={link.link}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className='flex justify-between text-white-400 mt-24 max-sm:flex-col max-sm:items-center'>
        <div className='flex flex-1 justify-start items-center gap-2 font-montserrat cursor-pointer'>
          <img
            src={copyrightSign}
            alt='copyright sign'
            width={20}
            height={20}
            className='rounded-full m-0'
          />
          <p>Copyright © 2025  All rights reserved.</p>
        </div>
        <p className='font-montserrat cursor-pointer'>Terms & Conditions &copy;2025</p>
      </div>
    </footer>
  );
};

export default Footer;