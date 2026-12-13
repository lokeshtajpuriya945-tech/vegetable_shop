import React, { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import data from '../assets/data'
import { CartContext } from '../context/CartContext'
const ProductDetails = () => {
  const { addToCart } = useContext(CartContext);


  const { id } = useParams();
  const [relate, setRelate] = useState([]);

  const findProduct = data.find((item) => item.id === Number(id))

  useEffect(() => {
    let copyData = [...data];
    copyData = data.filter((item) => item.category === findProduct.category);
    copyData = data.filter(item => item.id != findProduct.id);
    setRelate(copyData.slice(0, 10));



  }, [id])

  return (
    <div className='px-[1px]'>

      <div className=' flex  justify-center  items-center  '>
        <img
          className='h-40 w-40 md:h-60 md:w-60  '
          src={findProduct.image} alt="" />
        <div className=' mt-2 md:mt-8'>
          <h3 className='font-semibold underline text-green-800 md:text-xl mb-2 hidden md:flex'>{findProduct.name}</h3>
          {/* for small screen */}
          <h4 className='font-semibold underline text-green-800 md:hidden'>{findProduct.short_name}</h4>
          <p className=' text-[10px] md:text-[16px]'>⭐⭐⭐⭐⭐</p>
          <p className='text-[14px] hidden md:flex'>{findProduct.description}</p>
          {/*  for small screen */}
          <p className='text-[10px] md:hidden'>{findProduct.short_description}</p>
          <p className='border-b mb-3  border-green-800'>Rs.{findProduct.price}</p>
          <button
          onClick={() => addToCart(findProduct)}
            className='font-semibold border-2 border-green-800 rounded-xl px-5 py-1 text-[12px] md:text-[16px] mt-1 md:mt-3 hover:bg-green-800 hover:text-white transition-all '
          >Add to Cart</button>

        </div>


      </div>

      {/* Related products over here  */}
      <h2
        className='underline text-green-800 md:xl font-semibold md:px-13 my-8'
      >Related Products.</h2>
      <div className=' flex overflow-y-auto gap-5 md:px-13'>
        {
          relate.map((item) => {
            return (
              <Link to={`/${item.id}`} key={item.id}>
                <div className='w-38 md:w-50 shadow-md pb-3 rounded-b-md hover:scale-105 transition-all hover:shadow-xl'>
                  <img
                    className='h-38  w-38  md:h-50 md:w-50 object-cover rounded-t-md'
                    src={item.image}>

                  </img>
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
              </Link>
            )
          })
        }


      </div>




    </div>
  )
}

export default ProductDetails