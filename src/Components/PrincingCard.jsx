import React from 'react'
import Button from './Button'
import { FaArrowRightLong } from "react-icons/fa6";
import { BiCheckboxChecked } from "react-icons/bi";
const PrincingCard = ({ Offer, AUD, Display }) => {
    return (
        <div>

            
            <div className='space-y-1'>
                <p className='text-xl font-bold'>{Offer}</p>
                <p className='text-2xl font-bold'>{AUD}</p>
                <p>{Display}</p>
                <Button className='bg-blue-700 w-full transition-all delay-75 cursor-pointer rounded-2xl hover:bg-white hover:text-black  hover:border-blue-800 border-1 py-1 text-xl font-bold text-white'> Buy Now  <FaArrowRightLong className='inline ' /></Button>
            </div>
            <div className="space-y-1 mt-5">
                {/* 1 */}
                <div className="flex items-start gap-2">
                    <BiCheckboxChecked className="text-blue-700 text-2xl flex-shrink-0" />
                    <p className="text-sm">Job Posting 1</p>
                </div>

                {/* 2 */}
                <div className="flex items-start gap-2">
                    <BiCheckboxChecked className="text-blue-700 text-2xl flex-shrink-0" />
                    <p className="text-sm">
                        Boosted performance over Basic and Plus ads in search results and candidate emails.
                    </p>
                </div>

                {/* 3 */}
                <div className="flex items-start gap-2">
                    <BiCheckboxChecked className="text-blue-700 text-2xl flex-shrink-0" />
                    <p className="text-sm">
                        We post jobs on platforms like Instagram, Facebook, Twitter, and LinkedIn organically.
                    </p>
                </div>

                {/* Subtitle */}
                <p className="text-md  my-2 font-medium" >Reach quality applicants faster</p>

                {/* 4 */}
                <div className="flex items-start gap-2">
                    <BiCheckboxChecked className="text-blue-700 text-2xl flex-shrink-0" />
                    <p className="text-sm">
                        Instant notifications sent to our target applicant pool based on experience, availability, and location.
                    </p>
                </div>
            </div>

            

        </div>
    )
}

export default PrincingCard
