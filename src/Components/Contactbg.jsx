import React from 'react'
import ContactZoomBoy from '../assets/Images/SustainZoomBoycontact (1).png'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
const Contactbg = () => {
    const Navigation =useNavigate()
  return (
     <div className='flex 
                justify-between rounded-2xl '  style={{
                        background: "linear-gradient(to right, #0072ff, #00c6ff)",
                    }}>
                    <div className='space-y-2 p-5 text-white' >
                        <p className='text-3xl font-bold'>
                            Contact us
                        </p>
                        <p>
                            Connect with our team or investor relations team.
                        </p>
                        <Button onClick={()=> Navigation("/About-Us/Contact-Us")} className='bg-white rounded-2xl  px-4 font-medium text-blue-700 hover:bg-amber-100 p-2 ' > Contact Us</Button>
                    </div>
                    <div>
                        <img
                        className='h-40' src={ContactZoomBoy} alt="ContactZoomBoy" />
                    </div>
                </div>
  )
}

export default Contactbg
