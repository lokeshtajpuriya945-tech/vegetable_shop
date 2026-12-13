import React from 'react'
import hero_img from '../assets/image.png'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div className=' flex-col-reverse flex md:flex-row  justify-center items-center mb-9 md:mb-0'>
            {/* Left div */}
            <div className='md:w-[50%] px-1'>
                <p className='bg-green-100 text-green-800 rounded-xl text-[10px] font-semibold px-3 w-[200px] mb-3'>100% Organic & Fresh</p>
                <div className='leading-6 md:leading-10 text-green-1000'>
                    <h2 className='font-bold text-[16px] md:text-[29px] lg:text-[35px]'>Fresh Groceries,</h2>
                    <h2 className='font-bold text-[16px] md:text-[29px] lg:text-[35px]' >Delivered to Your</h2>
                    <h2 className='font-bold text-[16px] md:text-[29px] lg:text-[35px]'>Door in <span className='text-green-800'>15 Mins</span></h2>
                </div>
                <p className='text-[12px] pr-4 pt-4 pr-10'>Order crisp orgnic produce, pantry essential, fresh dairy, and
                    artisan goods. Get free delivary on your first order over $35.
                </p>

                <div className='flex gap-1 md:gap-4 lg:gap-8 mt-3 md:mt-4'>
                    <Link to={'/products'}
                        className='text-white rounded-md bg-green-600 font-bold md:px-5 md:py-1 text-[12px] md:text-[17px] flex items-center px-[10px] py-1 hover:bg-white hover:text-green-800 border border-green-600 transition-all '
                    >
                        Shop Now
                    </Link>
                    <Link
                        className='border border-green-600 rounded-md md:px-5 md:py-1 text-[10px] md:text-[17px] md font-semibold px-[5px] py-[1px] text-green-800 flex items-center hover:text-white hover:bg-green-600 transition-all '
                        to='/about'> View How to Use </Link>
                </div>

            </div>
            {/* Right div  */}
            <div className='w-[50%]  '>
                <img src={hero_img} alt="" />
            </div>
        </div>
    )
}

export default Hero