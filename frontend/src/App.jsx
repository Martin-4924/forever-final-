import React from 'react'
import { Routes,Route, UNSAFE_DataRouterStateContext  } from 'react-router-dom'
import Home from './pages/home'
import Collections from './pages/Collections'
import About from './pages/about'
import Contact from './pages/contact'
import Product from './pages/product'
import Cart from './pages/cart'
import Login from './pages/login'
import Placeorder from './pages/Placeorder'
import Orders from './pages/orders'
import Navbar from './components/Navbar'
import LatestCollection from './components/LatestCollection'
import Footer from './components/Footer'
import Searchbar from './components/Searchbar'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'


const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
       <ToastContainer />
       <Navbar />
       <Searchbar />
       
      <Routes>
             <Route path='/' element={<Home/>} />
            <Route path="/collection" element={<Collections />} />
             <Route path='/About' element={<About/>} />
             <Route path='/Contact' element={<Contact/>} />
             <Route path='/Product/:ProductId' element={<Product/>} />
             <Route path='/Cart' element={<Cart/>} />
             <Route path='/Login' element={<Login/>} />
             <Route path='/place_order' element={<Placeorder/>} />
             <Route path='/orders' element={<Orders/>} />
             <Route path='/verify' element={<Verify/>} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
