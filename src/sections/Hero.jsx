// /
import React, { useState, useContext } from "react";
import Button from "./Button";
import { FaMoon, FaSun } from "react-icons/fa";

import { arrowRight } from "../assets/icons";
import { statistics } from "../constants/index";
import { shoes } from "../constants/index";
import { bigShoe4 } from "../assets/images";
import ShoeCard from "../components/ShoeCard";
import { ThemeContext } from "../context/ThemeContext";

const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe4);

  // Theme context for the toggle button only
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      {/* Theme toggle button */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50  bg-gray-200 text-black rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        {theme === "light" ? <FaMoon size={20} /> : <FaSun size={20} />}
      </button>

      {/* Hero Section */}
      <section
        id="home"
        className="w-full flex xl:flex-row flex-col justify-center min-h-screen gap-10 max-container"
      >
        {/* Left content */}
        <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:px-6 pt-28">
          <p className="text-xl font-montserrat text-coral-blue">
            All Weather Collection
          </p>
          <h1 className="mt-10 font-palanquin text-8xl max-sm:text-[72px] max-sm:leading-[82px] font-bold">
            <span className="xl:whitespace-nowrap relative lg:z-10 md:z-10 pr-10">
              The Latest
            </span>
            <br />
            <span className="text-coral-blue inline-block mt-3">Hike </span> Shoes
          </h1>
          <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 max-w-lg">
            Explore Hike's world of premium outdoor gear and adventure footwear. Discover top-quality products designed to boost your performance and style on every journey. Shop the latest collections and enjoy unmatched comfort wherever you go. Join the Hike community today.
          </p>
          <Button label="Shop Now" iconUrl={arrowRight} />

          {/* Statistics */}
          <div className="flex justify-start items-start flex-wrap w-full mt-20 gap-16">
            {statistics.map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-bold font-palanquin">{stat.value}</p>
                <p className="leading-7 font-montserrat text-slate-gray">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right content */}
        <div className="relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-gradient-to-b from-blue-200 to-teal-50 bg-cover bg-center">
          <img
            src={bigShoeImg}
            alt="shoe collection"
            width={610}
            height={500}
            className="object-contain relative z-10"
          />
          <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
            {shoes.map((image, index) => (
              <div key={index}>
                <ShoeCard
                  index={index}
                  imgURL={image}
                  changeBigShoeImage={(shoe) => setBigShoeImg(shoe)}
                  bigShoeImg={bigShoeImg}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
