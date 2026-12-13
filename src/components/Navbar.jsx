import React, { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
const Navbar = () => {

  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()
  return (
    <div className='mb-4'>
      {/* Top Navbar */}
      <div className='h-5 bg-green-800 text-white flex text-[9px] justify-between font  items-center px-1  '>
        <p>☎️989 44 0003</p>
        <p>Get 50% discoutn this weak | Shop Now</p>
        <p>language</p>
      </div>

      {/* Main Navbar */}
      <div className='h-15 shadow-md flex justify-between px-1 md:px-5 items-center '>
        <Link to={'/'}> <h2 className='text-green-800 font-bold  md:text-[20px]'>Shopcart</h2></Link>
        {/* Navigates for pages  */}
        <div className=' hidden md:flex justify-center item-center font-semibold gap-6 '>
          <NavLink to={'/'} className={({ isActive }) => isActive ? " border-b-2 border-green-700 " : " border-b-2 border-transparent "} >Home</NavLink>
          <NavLink to={'/products'} className={({ isActive }) => isActive ? " border-b-2 border-green-700 " : " border-b-2 border-transparent "} >Products</NavLink>
          <NavLink to={'/contact'} className={({ isActive }) => isActive ? " border-b-2 border-green-700 " : " border-b-2 border-transparent "} >Contact</NavLink>
          <NavLink to={'/About'} className={({ isActive }) => isActive ? " border-b-2 border-green-700 " : " border-b-2 border-transparent "} >About</NavLink>
        </div>


        <div className='flex gap-3 text-[17px] items-center'>
          <select
            defaultValue="Categories"
            onChange={(e) => navigate(e.target.value)}
            className=" px-2  text-[13px] py-[2px] border border-gray-300 rounded-lg 
                bg-white text-gray-600 outline-none cursor-pointer
                focus:border-green-500"
          >


            <option value="/breverages">Beverages</option>
            <option value="/grocery">Grocery</option>
            <option value="/dairy">Dairy</option>
            <option value="/fruits">Fruits</option>
            <option value="/vegetable">Vegetable</option>
          </select>
          <Link to={'/login'} className='font-semibold text-[15px] '>Login</Link>
          <Link to={'/cart'} className='md:text-[27px]'>🛍️</Link>
          <button className=' text-bold md:hidden '
            onClick={() => setMenu(!menu)}
          >{menu ? "✕" : "☰"}</button>
        </div>

      </div>

      {/* Phone menu */}
      {
        menu && (
          <div className=' flex flex-col justify-center items-center shadow-md'>
            <Link onClick={() => setMenu(false)} className='font-semibold py-1 hover:bg-green-700 w-full text-center hover:text-white transition-all' to={'/products'}>Products</Link>
            <Link onClick={() => setMenu(false)} className='font-semibold py-1 hover:bg-green-700 w-full text-center hover:text-white transition-all' to={'/contact'}>contact</Link>
            <Link onClick={() => setMenu(false)} className='font-semibold py-1 hover:bg-green-700 w-full text-center hover:text-white transition-all' to={'/about'}>about</Link>

          </div>
        )
      }
    </div>
  )
}

export default Navbar