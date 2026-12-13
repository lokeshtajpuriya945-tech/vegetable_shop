import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useParams,Link } from 'react-router-dom';


const Cart = () => {
  const { id } = useParams();
  const { cart, removeItem, increaseQty, decreaseQty } = useContext(CartContext);
  if (cart.length === 0) {
    return (
      <div className='h-[60vh] flex items-center flex-col justify-center gap-3 '>
        <h2>Your Cart is Empty.</h2>
        <Link to={'/product'} className='bg-green-600 rounded px-2 text-white text-[12px] font-semibold md:text-[15px]  md:py-1 md:px-4 hover:text-green-800 border hover:bg-white transition-all'>Add Products Now.</Link>
        

      </div>
    )
  }

  return (
    <div className='md:px-10 px-1 flex flex-col    gap-10 mb-9'>
      {cart.map((item) => {
        return (
          <div key={item.id} className='flex items-center border justify-around  border-green-800 rounded-2xl'>
            <img
              className=' h-10 w-10 md:w-40 md:h-40'
              src={item.image} alt="" />
            <div>
              <p className='text-[10px] md:text-[16px] font-semibold text-green-800 underline'>{item.name}</p>
              <p className='text-[7px] md:text-[14px]'>{item.description}</p>
              <p className='text-[10px] md:text-[15px] font-semibold '>Rs.{item.price}</p>
            </div>
            <div className='flex  gap-1 md:gap-4 px-1 md:px-3 items-center justify-between'>
              <button onClick={() => increaseQty(item.id)} className=' p-1 bg-green-50 h-5 flex items-center hover:bg-green-700 rounded'>+</button>
              <p>{item.quantity}</p>
              <button onClick={() => decreaseQty(item.id)} className=' p-1 bg-red-50 h-5 flex items-center hover:bg-red-700 rounded'>-</button>

            </div>
            <button onClick={() => removeItem(item.id)} className='text-[10px] md:text-[16px] bg-red-100 text-white rounded  px-1 '>🗑</button>
          </div>
        )
      })}
    </div>
  )
}

export default Cart