import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Breverages from './components/Breverages'
import Dairy from './components/Dairy'
import Fruits from './components/Fruits'
import Grocery from './components/Grocery'
import Snack from './components/Snack'
import Footer from './components/Footer'
import Vegetable from './components/Vegetable'
import Singup from './pages/Singup'
import Login from './pages/Login'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/:id' element={<ProductDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path={"*"} element={<Error />} />

        <Route path='/breverages' element={<Breverages />} />
        <Route path='/dairy' element={<Dairy />} />
        <Route path='fruits' element={<Fruits />} />
        <Route path='/grocery' element={<Grocery />} />
        <Route path='/snack' element={<Snack />} />
        <Route path='/vegetable' element={<Vegetable />} />
        <Route path='/signup' element={<Singup />} />
        <Route path='/login' element={<Login />} />


      </Routes>
      <Footer />


    </div>
  )
}

export default App