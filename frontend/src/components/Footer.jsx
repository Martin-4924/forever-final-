import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='mt-40 text-sm'>

      {/* TOP GRID */}
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10'>
        
        <div>
          <img src={assets.logo} className='mb-5 w-36 logo' alt="" />
          <p className='w-full md:w-2/3 text-gray-600'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod quasi consequatur aperiam odit accusamus saepe similique commodi veniam praesentium, voluptatum distinctio nostrum repudiandae velit maiores placeat aut nemo, asperiores ducimus aspernatur dignissimos explicabo, tempore architecto? Quis totam provident possimus ipsam id maiores officiis, esse eum accusantium soluta dolore, error commodi.
          </p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+1-212-456-7890</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>

      </div>

      {/* FULL WIDTH LINE */}
      <hr className='w-full border-gray-300' />

      {/* CENTER TEXT */}
      <p className='py-5 text-sm text-center'>
        Copyright 2026@ forever.com - All Right Reserved.
      </p>

    </div>
  )
}

export default Footer;