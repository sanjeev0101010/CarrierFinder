import React from 'react'
import Search from './Search'
import Button from './Button'
import { FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
const Bulid = ({Filterchange , query}) => {
    const navigate=useNavigate();
return (
    <div className='text-center p-2  py-8 lg:m-20 bg-linear-330 bg-gray-50'>
        <p className='text-3xl font-bold'>Build your Career now</p>
        <p>1000+ jobs for you to explore</p>
        <Search

        
         query={query}
        onChange={Filterchange}
        
            wrapperClass="mt-2 mb-3 md:px-10 sm:px-3    text-center "
            formClass="bg-gray-100 align-middle  flex flex-wrap justify-between h-15 p-2 w-full max-w-full rounded-full shadow-2xl shadow-black-500 overflow-hidden"
            inputClass="px-2 flex-1 min-w-[100px] rounded-l h-12 focus-visible:outline-none border-r placeholder:text-black"
            selectClass="px-2 flex-1 min-w-[100px] h-12 focus-visible:outline-none border-r"
            optionClass="bg-white font-bold text-lg"
            btnClass="bg-blue-700 h-11  flex-none w-15    rounded-full mx-3  px-5" 
            iconClass="h-9 text-white text-center inline "
        />

        <div className='md:mx-20 '>
<p className='mt-20 text-lg text-left mb-4'>Popular search</p>
        <div className='space-x-5 text-sm md:text-md flex'>
            
             <Button className="text-left bg-blue-700  hover:bg-amber-50 hover:text-black text-white p-3 flex items-center rounded-sm" onClick={() => navigate("/Find-Jobs")}>
                <FaSearch className="mr-2  hover:text-black"/>
                Hotel Management
            </Button>
            <Button className="text-left bg-blue-700  hover:bg-amber-50 hover:text-black text-white p-3 flex items-center rounded-sm" onClick={() => navigate("/Find-Jobs")}>
                <FaSearch className="mr-2 hover:text-black" />
                Manufacturing, Logistics and Transport
            </Button>
        </div>
        </div>
    </div>
)
}

export default Bulid
