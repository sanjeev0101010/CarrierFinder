import React from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";


const Scroolcard = ({ title, image }) => {
  return (

    <div className='p-2  pl-5 border-1 border-gray-300 rounded-xl min-w-70  sm:min-w-54 h-40 space-y-3 inline-block sm:m-4.5  cursor-pointer'> 
      <div className=' flex justify-between text-left    font-bold '><p>{title}</p><p className='self-center  text-xl'><MdKeyboardArrowRight/></p></div>
      <p className='text-left text-xs'>(1) are actively hiring</p>
      <img className='h-10 border-1 border-gray-200  my-2 p-2 rounded-3xl' src={image} />
    </div>
 

  )
}

export default Scroolcard
