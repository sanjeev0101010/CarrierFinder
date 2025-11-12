import React from 'react'
import { IoCheckmarkCircle } from "react-icons/io5";
import { TiFlashOutline } from "react-icons/ti";
import { FaRegHeart } from "react-icons/fa";
import Button from './Button';
import { useNavigate } from "react-router-dom";

const EmployesCard = ({ name, description, location = "Australia", image }) => {
   const navigate = useNavigate();
  return (

    <div className="p-4   border border-gray-300 rounded-xl hover:shadow-lg hover:scale-102   transform transition duration-300 flex flex-col items-center text-center my-2 space-y-3 cursor-pointer
                w-11/12 sm:w-auto ">
      <img className="h-20 object-contain p-2 rounded-xl" src={image} alt={name} />

      <div className="font-bold text-lg">{name}</div>

      <p className="text-xs text-wrap">{description}</p>

      <p className="text-xs text-gray-500">{location}</p>

      <Button className="bg-blue-700 text-white hover:border-1  block rounded-full px-4 py-2 font-bold hover:bg-amber-50 hover:text-black transition duration-300" onClick={() => navigate("/CompanyCard-Deatils")}>
        View Detail
      </Button>
    </div>
  )
}

export default EmployesCard
