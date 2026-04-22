import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../components/ShopContext';
import Title from './Title';
import Productitem from '../components/Productitem';


const LatestCollection = () => {
   
    const { products  } = useContext(ShopContext);
    const [ latestProducts,setLatestProducts] = useState([]);
   
    useEffect(() => {
         setLatestProducts(products.slice(0,10));
    }, [products])
    

    return (
    <div className='my-16'>
      <div className='justify-center'>
      <Title text1={'LATEST'} text2={'COLLECTIONS'} />
      <p className=' w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
      Lorem ipsum is simple dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
      </p>
      <br />
      </div>

       {/* Rendering Products */}
       <div className='grid grid-col-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProducts.map((item,index)=> (
             <Productitem  key={index} id={item._id} image={item.image[0]} name={item.name} price={item.price}/>
          ))
        }
       </div>
    </div>
  )
}

export default LatestCollection
