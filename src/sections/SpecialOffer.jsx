import { arrowRight } from "../assets/icons";
import {  shoe4, } from "../assets/images";
import Button from './Button'

const SpecialOffer = () => {
  return (
    <section className='flex justify-between items-center max-xl:flex-col-reverse gap-10 max-container'>
      <div className='flex-1'>
        <img
          src={shoe4}
          alt='Shoe Promotion'
          width={773}
          height={687}
          className='object-contain w-full'
        />
      </div>
      <div className='flex flex-1 flex-col'>
        <h2 className='text-4xl font-palanquin font-bold'>
          <span className='text-coral-blue'>Exclusive </span>
          Deals
        </h2>
        <p className='mt-4 info-text'>
Discover a shopping experience where premium quality meets exceptional savings, setting us apart.        </p>
        <p className='mt-6 info-text'>
Experience a journey where your desires are met with excellence, and every moment surpasses expectations.        </p>

        <div className='mt-11 flex flex-wrap gap-4'>
          <Button label='Shop now' iconURL={arrowRight} />
          <Button
            label='Learn more'
            backgroundColor='bg-white'
            borderColor='border-slate-gray'
            textColor='text-slate-gray'
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;