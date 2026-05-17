 import React from 'react'

const NewsletterBox = () => {
  
  const onSubmitHandler = (event) =>{
   event.preventDefault();
}
  
  
    return (
   <div className='text-center bg-white dark:bg-gray-900 py-10'>
        <p className='text-2xl font-medium text-gray-800 dark:text-white'>Subscribe now & get 20% off</p>
       <p className='text-gray-500 dark:text-gray-400 mt-3'>
           Lorem ipsum is simple dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
        </p>
        <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 
border border-gray-300 dark:border-gray-700 
bg-white dark:bg-gray-800 pl-3 rounded'>
            <input className='w-full sm:flex-1 outline-none 
  bg-transparent text-black dark:text-white 
  placeholder-gray-400 dark:placeholder-gray-500'  type="email" placeholder='Enter your email' required />
            <button type='submit' className='bg-black text-white 
dark:bg-white dark:text-black 
text-xs px-10 py-4 font-medium rounded'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsletterBox