import React from 'react'
import { Link } from 'react-router-dom'

const Productitem = ({ id, image, name, price }) => {

  return (

<Link
to={`/product/${id}`}
className='text-gray-700 dark:text-gray-300 cursor-pointer'
>

<div className='dark-card rounded-2xl overflow-hidden p-3 h-full hover:shadow-2xl transition-all duration-300'>

<div className='overflow-hidden rounded-xl'>

<img
className='hover:scale-110 transition ease-in-out duration-500 w-full h-[240px] object-cover'
src={image}
alt=""
/>

</div>

<div className='pt-4'>

<p className='text-sm md:text-base font-medium text-gray-800 dark:text-white truncate'>
{name}
</p>

<p className='mt-2 text-sm font-semibold text-gray-600 dark:text-gray-400'>
${price}
</p>

</div>

</div>

</Link>

  )
}

export default Productitem