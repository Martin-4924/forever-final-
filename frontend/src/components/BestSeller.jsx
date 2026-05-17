import React, { useEffect, useState, useContext } from 'react'
import { ShopContext } from '../components/ShopContext';
import Title from './Title';
import Productitem from './Productitem';
import { motion } from "framer-motion";


const BestSeller = () => {
  
   const {products } = useContext(ShopContext);
   const [bestSeller,setBestSeller] = useState([]);
  
    useEffect(() => {
             const bestProduct = products.filter((item) =>(item.bestseller));
             setBestSeller(bestProduct.slice(0,5))
    },[products])

    return (
  <div className='my-10 bg-white dark:bg-gray-900'>
        <div className='text-center text-3xl py-8'>
            <Title text1={'BEST'} text2={'SELLERS'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base 
text-gray-600 dark:text-gray-400'>
            Lorem ipsum is simple dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
            </p>
         </div>
       
       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
bestSeller.map((item,index) => (

<motion.div
key={index}
animate={{
 y: index % 2 === 0
   ? [-20, 20, -20]
   : [20, -20, 20],
}}

transition={{
 duration: 3,
 repeat: Infinity,
 repeatType: "mirror",
 ease: "easeInOut",
}}


whileHover={{
 scale: 1.05,
}}
>

<Productitem
id={item._id}
name={item.name}
image={item.image[0]}
price={item.price}
/>

</motion.div>

))
}
       </div>
       
      
    </div>
  )
}

export default BestSeller