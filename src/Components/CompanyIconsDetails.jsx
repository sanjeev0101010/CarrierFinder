import React from 'react'
import { MdOutlineVerified } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { FcOrganization } from "react-icons/fc";
import { FcBriefcase } from "react-icons/fc";
import MapEmbed from './Map';

const CompanyIconsDetails = () => {
  return (
    <>
    <div>
    <div className='border-1 border-gray-300 p-5 max-h-fit rounded-2xl'>
      <p className='text-2xl text-blue-700 font-bold  '>Company Detail</p>
      <div className='grid grid-cols-3 gap-6 mt-5'>
        <div className=' space-y-2'>
        <MdOutlineVerified className='text-4xl text-blue-700' />
        <p className='text-sm text-gray-600'>
            VERIFIED
        </p>
        <p className='font-bold'>
            Yes
        </p>
       </div>
       <div className=' space-y-2'>
        <FaUsers className='text-4xl text-blue-700' />
        <p className='text-sm text-gray-600'>
           COMPANY SIZE
        </p>
        <p className='font-bold'>
           1-10
        </p>
       </div>
         <div className=' space-y-2'>
        <LiaBirthdayCakeSolid className='text-4xl text-blue-700' />
        <p className='text-sm text-gray-600'>
          FOUNDED IN
        </p>
         <p className='font-bold'>
           2014
        </p>
       </div>
        <div className=' space-y-2'>
        <FcOrganization  className='text-4xl text-blue-700'/>
        <p className='text-sm text-gray-600'>
           ORGANIZATION TYPE
        </p>
        <p className='font-bold'>
           Private
        </p>
       </div>
        <div className=' space-y-2'>
        <FcOrganization  className='text-4xl text-blue-700'/>
        <p className='text-sm text-gray-600'>
            TOTAL OFFICES
        </p>
       <p className='font-bold'>
            1
        </p>
       </div>
          <div className=' space-y-2'>
        <FcBriefcase className='text-4xl text-blue-700' />
       <p className='text-sm text-gray-600'>
           OPEN JOBS
        </p>
         <p className='font-bold'>
           0
        </p>
       </div>
       
       
      </div>

    </div>
    <MapEmbed/>
    </div>
    </>
  )
}

export default CompanyIconsDetails
