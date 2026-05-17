// import React, { useContext, useState } from 'react'
// import {assets} from '../assets/assets'
// import { Link, NavLink } from 'react-router-dom'
// import { ShopContext } from './ShopContext'

// const Navbar = () => {
//     const [visible, setVisible] = useState(false)
//     const {setShowSearch , getCartCount,navigate , token, setToken, setCartItems} = useContext(ShopContext);
//     const logout = ()=> {
//         navigate('/login')
//         localStorage.removeItem('token')
//         setToken('')
//         setCartItems({})
        
//     }
//   return (
//     <>
    
//     <div className='flex items-center justify-between py-5 font-medium '>
      
//     <Link to='/'>
//      <img src={assets.logo} className='w-36' alt="" />
//        </Link>
 
//     <ul className="hidden sm:flex gap-8 text-sm text-gray-700">
//         <li>
//            <NavLink to="/" style={{ textDecoration: "none", color: "#374151" }}className="flex flex-col items-center ">
//             <p style={{ margin: 0 }}>HOME</p>
//             <hr style={{ backgroundColor:"#374151"}} className='w-2/4 border-none h-[1.5px]  hidden'/>
//             </NavLink>
//         </li>
        
//         <li>
//          <NavLink to="/Collections" style={{ textDecoration: "none", color: "#374151" }}className="flex flex-col items-center ">
//             <p style={{ margin: 0 }}>COLLECTIONS</p>
//             <hr style={{ backgroundColor:"#374151"}} className='w-2/4 border-none h-[1.5px] hidden'/>
//         </NavLink>
//        </li>
        
//         <li>
//         <NavLink to="/about" style={{ textDecoration: "none", color: "#374151" }}className="flex flex-col items-center ">
//            <p style={{ margin: 0 }}>ABOUT</p>
//            <hr style={{ backgroundColor:"#374151"}} className='w-2/4 border-none h-[1.5px]  hidden'/>
//         </NavLink>
//         </li>

//        <li>
//         <NavLink to="/contact" style={{ textDecoration: "none", color: "#374151" }}className="flex flex-col items-center ">
//            <p style={{ margin: 0 }}>CONTACT</p>
//            <hr style={{ backgroundColor:"#374151"}} className='w-2/4 border-none h-[1.5px] hidden'/>
//        </NavLink>
//        </li>
        
       

//        </ul>
//        <div className='flex items-center gap-6'>
//             <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
                
//             <div className='group relative'>
              
//               <img onClick={()=>  token ? null : navigate('/login') } className='w-5 cursor-pointer'src={assets.profile_icon} alt="" />
//               {/* Drop down menu */}
//                 { token && 
//                 <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
//                     <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded '>
//                         <p className='cursor-pointer hover:text-black'>My Profile</p>
//                         <p onClick={()=> navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
//                         <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
//                     </div>
//                 </div>}
//                 </div>    
//                 <Link to='/cart' className='relative'>
//                    <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
//                    <p className='absolute right-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[-8px]'>{getCartCount()}</p>
//                 </Link>
//                <img 
//                 onClick={()=>setVisible(true)}
//                 src={assets.menu_icon} 
//                 className='w-5 cursor-pointer sm:hidden' 
//                 alt="" 
//                 />
//        </div>
//    </div>
     
//      {/* Mobile Menu */}

//      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>

//      <div className='flex flex-col text-gray-600'>

//         <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
//             <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
//             <p>Back</p>
//          </div>

//           <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border-gray-300' to="/">HOME</NavLink>
 
//           <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border-gray-300' to="/Collections">COLLECTIONS</NavLink>

//          <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border-gray-300' to="/about">ABOUT</NavLink>

//          <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border-gray-300' to="/contact">CONTACT</NavLink>
          
//         </div>
//     </div>
//    </>
//   )
// }

// export default Navbar


 import React, { useContext, useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../components/ShopContext'
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments } from '@fortawesome/free-solid-svg-icons';

const NavBar = ({ setIsChatOpen }) => {
  const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
    setDarkMode(true);
  } else {
    document.documentElement.classList.remove('dark');
    setDarkMode(false);
  }
}, []);

const toggleDark = () => {
  const newMode = !darkMode;
  setDarkMode(newMode);

  if (newMode) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};
    const [visible, setVisible] = useState(false);
    const {setShowSearch, setSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext);
    const logout = () => {
      navigate('/login')
      localStorage.removeItem('token')
      setToken('')
      setCartItems({})
    }
  return (
<motion.div
initial={{ y: -80, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.7 }}
className="flex items-center justify-between py-5 font-medium 
bg-white dark:bg-gray-900 
text-black dark:text-white px-6 border-b border-gray-200 dark:border-gray-700"
>
      {/* Logo */}
      <Link 
  to='/' 
  onClick={()=>{
    setSearch("");
    setShowSearch(false);
  }}
>
  <img src={assets.logo} className="w-36 logo" />
</Link>

      {/* Navigation Links */}
       <ul className="hidden sm:flex gap-5 text-sm">
        <motion.li
whileHover={{ scale: 1.1 }}
transition={{ duration: 0.2 }}
>
         <NavLink 
  to="/" 
  onClick={()=>{
    setSearch("");
    setShowSearch(false);
  }}
  className="flex flex-col items-center gap-1  group "
>
 <p className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300">HOME</p>
</NavLink>
      </motion.li>
       <motion.li
whileHover={{ scale: 1.1 }}
transition={{ duration: 0.2 }}
>
          <NavLink to="/collection" className="flex flex-col items-center gap-1  group">
            <p className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300">COLLECTION</p>
           <hr className="w-2/4 border-none h-[2px] bg-black dark:bg-white hidden group-hover:block" />
          </NavLink>
        </motion.li>
        <motion.li
whileHover={{ scale: 1.1 }}
transition={{ duration: 0.2 }}
>
          <NavLink to="/about" className="flex flex-col items-center gap-1  group ">
            <p className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300">ABOUT</p>
           <hr className="w-2/4 border-none h-[2px] bg-black dark:bg-white hidden group-hover:block" />
          </NavLink>
        </motion.li>
       <motion.li
whileHover={{ scale: 1.1 }}
transition={{ duration: 0.2 }}
>
          <NavLink to="/contact" className="flex flex-col items-center gap-1  group ">
            <p className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300">CONTACT</p>
       <hr className="w-2/4 border-none h-[2px] bg-black dark:bg-white hidden group-hover:block" />
          </NavLink>
        </motion.li>
      </ul>

      {/* Profile and Cart */}
      <div className="flex items-center gap-6">

      
        <img onClick={() => setShowSearch(true)} src={assets.search_icon} className="w-5 cursor-pointer dark:invert" alt="Search" />
        <button 
  onClick={toggleDark} 
  className="border border-gray-300 dark:border-gray-600 px-2 py-1 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition"
>
  {darkMode ? '☀️' : '🌙'}
</button>

        <div className="group relative">
          <img onClick={() => token ? null : navigate('/login')} className="w-5 cursor-pointer dark:invert" src={assets.profile_icon} alt="Profile" />
          {token && <div className="hidden group-hover:block absolute right-0 pt-4 bg-white dark:bg-gray-800 shadow-md rounded">
  <div className="flex flex-col gap-2 w-36 py-3 px-5 
  bg-slate-100 dark:bg-gray-700 
  text-gray-600 dark:text-gray-300 rounded">
              <p className="cursor-pointer hover:text-black dark:hover:text-white">My Profile</p>
              <p onClick={()=> navigate('/orders')} className="cursor-pointer hover:text-black dark:hover:text-white">Orders</p>
              <p onClick={logout} className="cursor-pointer hover:text-black dark:hover:text-white">Logout</p>
            </div>
          </div>}
        </div>

        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-5 min-w-5 dark:invert" alt="Cart" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 
bg-black text-white dark:bg-white dark:text-black">
            {getCartCount()}
          </p>
        </Link>
         <button
  onClick={() => setIsChatOpen(true)}
  className="
    p-2 rounded-full
    bg-gray-200 dark:bg-gray-800
  "
>

  <FontAwesomeIcon
    icon={faComments}
    className="
      text-2xl
      text-black
      dark:text-white
      hover:scale-110
      transition-all
      duration-300
    "
  />

</button>
        <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden dark:invert' alt="" />
      </div>
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden 
bg-white dark:bg-gray-900 
text-black dark:text-white
transition-all ${visible ? 'w-full' : 'w-0'}`}>
      <div className="flex flex-col">
            <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3">
            <img src={assets.dropdown_icon} className="h-4 rotate-180 dark:invert" alt="" />
           <p className="text-gray-700 dark:text-gray-300">Back</p>
            </div>
        <NavLink 
  to="/"
  onClick={()=>{
    setVisible(false);
    setSearch("");
    setShowSearch(false);
  }} 
className='py-2 pl-6 border border-gray-200 dark:border-gray-700'
>
  HOME
</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border border-gray-200 dark:border-gray-700' to="/collection">COLLECTION</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border border-gray-200 dark:border-gray-700' to="/about">ABOUT</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border border-gray-200 dark:border-gray-700' to="/contact">CONTACT</NavLink>
        </div>
        </div>
   </motion.div>
  );
};

export default NavBar; 