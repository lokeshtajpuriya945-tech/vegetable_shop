import React, { useContext, useEffect, useState } from 'react'
import data from '../assets/data.jsx'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'
const Vegetable = () => {
    const products = data.filter((item) => item.category === "vegetable");

    const { addToCart } = useContext(CartContext);

    return (
        <div className='flex justify-center items-center  flex-col px-1 md:px-10  mb-10'>
            <h2 className='w-full text-green-800 font-bold md:text-[20px] my-5  md:px-10 lg:px-20 px-1 md:text-center border-b border-green-800'> Fresh Vegetables</h2>
            <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4   md:gap-5 lg:gap-10 gap-3 md:gap-y-9  px-[1px] " >
                {
                    products.map((item) => {
                        return (


                            <div className='w-38 md:w-50 shadow-md pb-3 rounded-b-md  hover:scale-105 transition-all hover:shadow-xl  ' key={item.id}>
                                <Link to={`/${item.id}`}>
                                    <img
                                        className='h-38  w-38  md:h-50 md:w-50 object-cover rounded-t-md'
                                        src={item.image}>

                                    </img>
                                </Link>
                                <div className=' w-38 md:w-50 px-1 '>
                                    <div
                                        className='flex  justify-between w-full '
                                    >
                                        <h2 className='font-semibold '>{item.short_name}</h2>
                                        <p>Rs.{item.price}</p></div>
                                    <p className='text-[8px]'>{item.short_description}</p>
                                    <p className='text-green-800'>★ ★ ★ ★ ★ | 13%/off</p>
                                    <button
                                    onClick={() => addToCart(item)}
                                        className='font-semibold border-2 border-green-800 rounded-xl px-5 py-1 text-[12px] md:text-[16px] mt-1 md:mt-3 hover:bg-green-800 hover:text-white transition-all '
                                    >Add to Cart</button>
                                </div>
                            </div>

                        )
                    })
                }

            </div>
        </div>
    )
}

export default Vegetable;