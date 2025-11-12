import React from 'react'
import { FaLocationDot } from 'react-icons/fa6'
import { FaClockRotateLeft } from "react-icons/fa6";
import { GoAlertFill } from "react-icons/go";
import Image from '../assets/Images/mainro-pty-ltd-atf-mainro-family-trust-company-image.jpeg'

import Button from '../Components/Button'
import CompanyIconsDetails from '../Components/CompanyIconsDetails';
import FeatureCard from '../Components/FeatureCard';


const CompanyCardDetails = () => {
  return (
    <>
      <div className='grid grid-cols-2 gap-3 m-5 md:m-10 '>
        <div className='space-y-10'>
          <div className='border-1 rounded-2xl max-h-fit  border-gray-300 max-w-fit '>
            <div className=' flex  space-y-15 p-3 '>
              <div className='w-29 h-14 mt-5 mr-5  bg-white align-middle'>
                <img
                  className='h-10 w-25  m-2  ' src={Image} />
              </div>
              <div className='w-140 space-y-2'>
                <p className='text-xl text-black font-bold'>
                  Mainro Pty Ltd ATF Mainro Family Trust
                </p>
                <p className='text-gray-500'>
                  Distribution and Logistics
                </p>
                <div className=' '>
                  <FaClockRotateLeft className=' inline mr-3 text-sm text-blue-700' />
                  <span className='text-gray-500 text-sm'>Member Since, Jul 01, 2025</span>
                </div>
                <div className=''>
                  <FaLocationDot className=' text-blue-700 text-sm inline mr-3' />
                  <span className='text-gray-500 text-sm'>Piara Waters, 6112, Perth, Western Australia</span>
                </div>
              </div>

            </div>
            <div className=' flex  justify-center  rounded-b-2xl   bg-blue-50 p-4'>
              <Button className='border-1 rounded-lg  cursor-pointer p-1 ml-5  font-medium hover:text-white hover:bg-blue-700 px-5 border-blue-700 text-blue-700' >Add to Favourite</Button>
              <Button className="group border-1 rounded-lg p-1  cursor-pointer ml-5 font-medium hover:text-white hover:bg-red-500 px-5 text-red-500 border-red-500 flex items-center">
                <GoAlertFill className="text-red-500 text-sm mr-1 group-hover:text-white transition" />
                Report Abuse
              </Button>
            </div>
          </div>
          <div className='max-w-200  border-1 p-10 rounded-2xl border-gray-300'>
            <p className='text-2xl font-bold  my-2'>About Company</p>
            <p className=' '>The Trustee for Mainro Family Trust is involved in providing specialized services in the telecom and landscaping sectors based in Perth, Australia. With a focus on delivering high-quality telecom solutions and transforming outdoor spaces through expert landscaping, we are dedicated to meeting our clients' diverse needs with professionalism and excellence. To support our growing operations, we are currently seeking two skilled Truck Drivers to handle the transportation of equipment and materials essential for our services. Join us in supporting our mission to enhance communication infrastructure and create beautiful landscapes across the region.</p>
          </div>

        </div>

        <CompanyIconsDetails />

      </div>





    </>
  )
}

export default CompanyCardDetails
