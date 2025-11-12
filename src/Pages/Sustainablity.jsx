import React from 'react'
import Sustainbg from '../assets/Images/sustain2.png'
import SustainPiontBg from '../assets/Images/careerfinders.co_sustain.png'
import Button from '../Components/Button'
import { Link } from 'react-router-dom'

import Contactbg from '../Components/Contactbg'


const Sustainablity = () => {
    const ButtonName = ["Sustainability Report", " ESG Overview", " Impact Initiatives ", " Future Goals"]

    return (
        <div className='sm:p-5 p-1  sm:m-10 lg:m-20'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Text Section */}


                {/* Image Section */}
                <div className="flex justify-center">
                    <img
                        className="h-60 sm:h-72 md:h-80 lg:h-96 rounded-2xl object-cover"
                        src={Sustainbg}
                        alt="Sustain"
                    />
                </div>
                <div className="space-y-3">
                    <p className="text-3xl md:text-4xl font-semibold">Our Commitment</p>
                    <p className="text-sm md:text-base text-gray-700">
                        Guided by our core belief — It’s more than a job, it’s your future — we are dedicated to acting responsibly and sustainably. Every decision we make is grounded in long-term thinking that supports social wellbeing and economic strength.<br />

                        We see employment as a powerful driver of progress — one that can uplift communities, promote equality, and help individuals build stronger futures. Our sustainability efforts focus on areas where we can create real impact while staying accountable to the people who trust us.
                    </p>
                </div>
            </div>


            <div className=' mt-10 md:mt-20 text-center'>
                <img
                    className="h-80 sm:h-82 md:h-100 lg:h-120 rounded-2xl mx-auto object-cover"
                    src={SustainPiontBg}
                    alt="SustainPiontBg"
                />
                <div className='sm:flex space-y-2 
                 justify-center mt-10'>
                    {ButtonName.map((item, index) => {
                        return (
                            <Button
                                key={index}
                                className="p-2 border-1 h-10  font-medium rounded-md border-blue-700 mr-3 hover:bg-blue-700 text-blue-700 hover:text-white"
                            >
                                {item}
                            </Button>
                        );
                    })}
                </div>



            </div>
            <div className='  px-5 sm:px-10 lg:px-20'>
                <div className=' mt-5'>
                    <p className='text-lg font-bold mb-3'>Our Key Focus Areas:</p>
                    <ul className='list-disc  '>
                        <li className='text-md  font-medium'><Link to="#"> Human rights</Link> </li>
                        <p className='text-sm mb-3 '>We champion fair employment, value diversity and inclusion, and collaborate with organizations that share our commitment to ethical hiring.</p>
                        <li className='text-md  font-medium'><Link to="#"> Social impact</Link> </li>
                        <p className='text-sm mb-3 '>We open doors to meaningful work for underserved communities, new graduates, and job seekers of all backgrounds.</p>
                        <li className='text-md  font-medium'><Link to="#">Data Privacy & Cybersecurity</Link> </li>
                        <p className='text-sm mb-3 '>User trust is our top priority. We maintain strong data protection standards and follow a privacy-first approach across our platform.

                        </p>
                        <li className='text-md  font-medium'><Link to="#">Our People</Link> </li>
                        <p className='text-sm mb-3 '>We nurture a culture of learning, support, and ethical leadership, empowering our team to grow and lead with purpose.

                        </p>
                        <li className='text-md  font-medium'><Link to="#">Environmental Awareness</Link> </li>
                        <p className='text-sm mb-3 '>As a digital-first business, we focus on energy efficiency and minimizing our environmental footprint in every way we can</p>

                        <li className='text-md  font-medium'><Link to="#">Ethical Business Practices</Link> </li>
                        <p className='text-sm mb-3 '>We hold ourselves to high standards of integrity, transparency, and compliance across all the regions where we operate.</p>



                    </ul>
                </div>
                <div className='pb-10 pt-5'>
                    <p className='text-3xl mb-3 font-bold'>
                        Sustainability at CareerFinders
                    </p>
                    <p className='text-sm'>At CareerFinders, we believe in shaping a brighter future — not just through meaningful employment, but also through the way we operate as a company. As a people-first platform, we aim to make a lasting, positive difference for individuals, businesses, and the communities we support.</p>


                </div>


            </div>
            <Contactbg />
        </div>
    )
}

export default Sustainablity
