import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import ipslogo from "../assets/Images/ipslogo.png";
import kslogo from "../assets/Images/ks.png"
import searchtalent from "../assets/Images/searchtalent.png"
import logo from "../assets/Images/di.png"



const Footer = () => {
  const quicklinks = ["Home", "Contact Us", "Post a Job", "FAQs", "About Us", "Empolyer", "Terms Of Use"];
  const roles = [
    "Architects & Construction",
    "Medicine",
    "Information Technology",
    "HR",
    "Database Administration (DBA)",
    "Health Care Provider",
    "cook / chef",
    "Customer Support",
    "Software & Web Development",
    "Graphic Design"
  ];
  const Industry = [
    "Electronics",
    "Banking / Financial Services",
    "Education / Training",
    "Distribution and Logistics",
    "Health & Fitness",
    "Accounting / Taxation",
    "Construction / Cement / Metals",
    "Travel / Tourism / Transportation",
    "Telecommunication / ISP",
    "Advertising / PR"
  ];
  return (
    <>
      <div className="max-w-full ">
        <div className=" p-10 grid justify-items-center grid-cols-1  md:grid-cols-4  justify-center    bg-blue-100   ">
          {/* contect div */}
          <div className="  sm:col-span-4 md:col-span-1 justify-center  px-2 space-y-3 align-middle">
            <h2 className='font-bold text-xl   '>Contact Us</h2>
            <div className='flex  text-wrap text-md  space-x-2 font-medium hover:text-blue-600 text-gray-600 '><FaLocationDot  className='md:text-lg'/><p>  Box 30, Corio, Victoria 3214, Australia </p></div>
             <a className='flex text-wrap text-md space-x-2 font-medium hover:text-blue-600 text-gray-600' href="#"> <MdOutlineEmail  className='md:text-lg'/><p > info@careerfinders.co</p></a> 
            <div className="flex  space-x-2">
              <BsInstagram   className='text-4xl text-fuchsia-600'/>
              <FaFacebook className='text-4xl text-blue-600' />
              <FaXTwitter className='text-4xl' />
              <FaLinkedin  className='text-4xl text-blue-800'  />
            </div> 
          </div>
          {/* quick links */}
          <div className=" sm:col-span-2 md:col-span-1 my-5   md:my-0  md:flex-col justify-center px-2 space-y-3  align-middle"> 
            <h1 className='font-bold text-xl   '>Quick Links</h1>
            <ul>
              {quicklinks.map((item, index) => (
                <li key={index}className=' py-1 text-sm text-gray-600 font-medium hover:text-blue-600'><a  href='#' >{item}</a></li>
              ))}
            </ul>
          </div>
          {/* jobs */}
          <div className=" sm:col-span-2 my-5  md:my-0 md:col-span-1 md:flex-col justify-center px-2 space-y-3  align-middle">
            <h1 className='font-bold text-xl   '>Jobs By Functional Area</h1>
            <ul>
              {roles.map((item, index) => (
                 <li key={index} className=' py-1 text-sm text-gray-600 font-medium hover:text-blue-600'><a href='#' >{item}</a></li>
              ))}
            </ul>
          </div>
          {/* Industry */}
          <div className=" sm:col-span-4 md:col-span-1 flex-col justify-center px-2 space-y-3 align-middle">
            <h1 className='font-bold text-xl   '>Jobs By Industry</h1>
            <ul>
              {Industry.map((item, index) => (
                 <li   key={index} className='  py-1 text-sm text-gray-600 font-medium hover:text-blue-600'><a href='#'>{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
      
      <div className="flex p-3   justify-evenly lg:justify-around space-x-2 " >
        <div className="flex  justify-around align-bottom  " >
        <img  className=" h-15 self-center-safe  md:h-10"src={ipslogo} />
        <div className=" self-start  md:self-center text-wrap ">
          <p className='  md:max-w-80  lg:max-w-90 text-md text-wrap md:text-sm'>All trademarks are the property of their respective owners.</p>
           <p className=' text-md md:max-w-75  lg:max-w-90 text-wrap md:text-sm'>  All rights reserved © 2025 <span className='text-gray-500  font-medium' >IPS. Abn. No: 021 662 655 665</span></p> 
        </div>
             
      </div>
      <div className=" hidden md:flex  lg:space-x-1.5  md:  align-middle ">
        <p className='self-center text-sm   pr-2 text-wrap  text-right'>Our all businesses</p>
        
        <div className=" flex  justify-around grow-12 self-center-safe  lg:space-x-2   ">
           <img  className='md:h-7 lg:10 p-0.5' src={kslogo} />
        <img className='md:h-7  lg:h-10  p-0.5' src={logo} />
        <img className='md:h-8  lg:h-10 p-0.5' src={searchtalent} />
        </div>
        </div>
       

      
      </div>
      </div>
    </>
  )
}

export default Footer
