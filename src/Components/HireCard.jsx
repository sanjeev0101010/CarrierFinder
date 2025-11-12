import React from 'react'
import { IoCheckmarkCircle } from "react-icons/io5";
import { TiFlashOutline } from "react-icons/ti";
import { FaRegHeart } from "react-icons/fa";
import Button from './Button';
import { useNavigate } from 'react-router-dom';

const HireCard = ({ 
  name, 
  image, 
  salary = "$75,000-$85,000",
  location = "Perth, Western Australia",
  isVerified = true,
  salaryType = "Yearly",
  isFeatured = true,
  isUrgent = true,
  postedTime = "1 month ago",
  employmentType = "Full-time",
 
}) => {
  const navigate = useNavigate();
  
  return (
    <div className="group p-6 mx-4 border border-gray-200 rounded-2xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300 
                   flex flex-col items-left text-left space-y-4 cursor-pointer bg-white hover:border-blue-200
                   relative overflow-hidden">
      
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

      {/* Header Section */}
      <div className='flex justify-between items-start'>
        <div className="flex items-center space-x-4">
        
          <div>
            <p className='text-lg font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full'>{salary}</p>
            {isVerified && (
              <p className='text-green-600 text-sm font-medium mt-1 flex items-center'>
                <IoCheckmarkCircle className='text-green-500 inline mr-1' />
                Verified
                <span className='text-gray-600 pl-2 font-normal'>{salaryType}</span>
              </p>
            )}
          </div>
        </div>
        
        {/* Featured Badge */}
        {isFeatured && (
          <div className="bg-amber-100 absolute right-0 top-0 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center">
            ⭐ Featured
          </div>
        )}
      </div>

      {/* Job Title */}
      <div className="font-bold text-2xl text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
        {name}
      </div>

      {/* Company Info */}
      <div className="space-y-2">
        <p className="text-gray-700 font-medium text-base leading-relaxed">{name}</p>
        <div className="flex items-center text-gray-500">
          <span className="mr-2">📍</span>
          <p className="text-sm">{location}</p>
        </div>
      </div>

      {/* Tags Section */}
      <div className='flex flex-wrap gap-3'>
        {isUrgent && (
          <Button className='font-semibold text-sm text-white bg-red-500 hover:bg-red-600 border-0 rounded-full px-4 py-2 transition-all duration-200 shadow-md hover:shadow-lg'>
            🚀 Urgently hiring
          </Button>
        )}
        <Button className='font-medium text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 border-0 rounded-full px-4 py-2 transition-colors duration-200'>
          📅 {postedTime}
        </Button>
        <Button className='font-medium text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 border-0 rounded-full px-4 py-2 transition-colors duration-200'>
          🕒 {employmentType}
        </Button>
      </div>

      {/* Action Buttons */}
      <div className='flex items-center justify-between mt-2'>
        <Button 
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                     text-white rounded-full px-6 py-3 font-bold hover:shadow-xl transition-all duration-300 
                     transform hover:scale-105 flex items-center space-x-2 shadow-lg"
        >
          <span>Apply Now</span>
          <TiFlashOutline className='text-yellow-300 text-lg' />
        </Button>
        
        <Button 
          className='border-2 border-blue-200 bg-white hover:bg-blue-50 hover:border-blue-400 
                     p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-sm'
          onClick={() => navigate("/Login")}
        >
          <FaRegHeart className='text-blue-500 hover:text-red-500 text-lg transition-colors duration-300' />
        </Button>
      </div>

     
    </div>
  )
}

export default HireCard