import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "framer-motion";

const Hero = () => {
   
  const fadeAnimation = (delay) => ({
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: [0, 1, 1, 1, 0],
    y: [20, 0, 0, 0, -20],
  },
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut",
    delay: delay,
    times: [0, 0.15, 0.5, 0.8, 1],
  },
});
 


  return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 1 }}
className='flex flex-col sm:flex-row 
border border-gray-300 dark:border-gray-700
bg-white dark:bg-gray-900
overflow-hidden'
>
      {/* Hero left side */}
      <motion.div
initial={{ x: -100, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
transition={{ duration: 1 }}
className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'
>
      <motion.div

className='text-gray-700 dark:text-gray-300'
>
<motion.div
{...fadeAnimation(0)}
className='flex items-center gap-2 '
>
         <p className='w-8 md:w-11 h-[2px] bg-gray-700 dark:bg-gray-300'></p>
        <p className='font-medium text-sm md:text-base text-gray-600 dark:text-gray-400'>OUR BESTSELLERS</p>
        </motion.div>
<motion.h1
{...fadeAnimation(1.5)}
className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed 
text-black dark:text-white'
>Latest Arrivals</motion.h1>
<motion.div
{...fadeAnimation(3)}
className='flex items-center gap-2'
>
         <motion.p
whileHover={{ scale: 1.1 }}
transition={{ duration: 0.3 }}
className='font-semibold text-sm md:text-base 
text-gray-800 dark:text-gray-200 cursor-pointer'
>
  SHOP NOW
</motion.p>
       <p className='w-8 md:w-11 h-[1px] bg-gray-700 dark:bg-gray-300'></p>
       </motion.div>
      </motion.div>
      </motion.div>
      {/*Hero right side */}
     <div className='w-full sm:w-1/2 overflow-hidden'>

<motion.img
animate={{
 x: [40, -40, 40],
}}

transition={{
 duration: 6,
 repeat: Infinity,
 ease: "easeInOut",
}}

whileHover={{ scale: 1.05 }}

className='w-full'
src={assets.hero_img}
alt=""
/>

</div>

   </motion.div>
  )
}

export default Hero