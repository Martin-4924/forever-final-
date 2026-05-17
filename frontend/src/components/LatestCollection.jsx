import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../components/ShopContext';
import Title from './Title';
import Productitem from '../components/Productitem';
import { motion } from "framer-motion";

const LatestCollection = () => {

  
    const { products  } = useContext(ShopContext);
    const [ latestProducts,setLatestProducts] = useState([]);
   
    useEffect(() => {
   
         setLatestProducts(products.slice(0,10));
    }, [products])
    
    const frontProducts = latestProducts.slice(0,5);
const backProducts = latestProducts.slice(5,10);

    return (
   <motion.div
initial={{ opacity: 0 }}
whileInView={{ opacity: 1 }}
transition={{ duration: 1 }}
viewport={{ once: true }}
className='my-16 bg-white dark:bg-gray-900'
>
    <motion.div
initial={{ opacity: 0, y: -30 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
className='justify-center'
>
      <Title text1={'LATEST'} text2={'COLLECTIONS'} />
      <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base 
text-gray-600 dark:text-gray-400 text-center'>
      Lorem ipsum is simple dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
      </p>
      <br />
  </motion.div>

      {/* Rendering Products */}
      {/* Rendering Products */}

<div className='grid grid-cols-5 gap-4'>

   {
latestProducts.slice(0,5).map((item,index)=> {

const backItem = latestProducts[index + 5];

return (

<motion.div
key={index}
className='relative w-full max-w-[220px]'
style={{
 perspective: 1000,
}}
whileHover={{
 scale: 1.05,
}}
>

<motion.div
animate={{
 rotateY: [0, 0, 180, 180, 0],
}}
transition={{
 duration: 12,
 repeat: Infinity,
 ease: "easeInOut",
 times: [0, 0.4, 0.5, 0.9, 1],
 delay: index * 0.4,
}}
style={{
 transformStyle: "preserve-3d",
 position: "relative",
 width: "100%",
height: "320px",
}}
>

{/* FRONT */}

<div
className='absolute inset-0 w-full h-full'
style={{
 backfaceVisibility: "hidden",
}}
>

<Productitem
id={item._id}
image={item.image[0]}
name={item.name}
price={item.price}
/>

</div>

{/* BACK */}

<div
className='absolute inset-0 w-full h-full'
style={{
 transform: "rotateY(180deg)",
 backfaceVisibility: "hidden",
}}
>

{backItem && (

<Productitem
id={backItem._id}
image={backItem.image[0]}
name={backItem.name}
price={backItem.price}
/>

)}

</div>

</motion.div>

</motion.div>

)
})
}

</div>




    </motion.div>
  )
}

export default LatestCollection