import React from 'react';
import Button from "./Button"
import { LuCalendar } from "react-icons/lu";
import { TbBriefcase } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Insightcard = ({ post }) => {
    return (<>

        <div className="hover:shadow-xl transition duration-300 border rounded-3xl relative border-gray-200 ">
            {/* Top Section with Image and Content */}
            <div className="bg-white rounded-t-3xl border-b-0 h-80 overflow-hidden">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover"
                />
                <div className="p-5  space-y-3">
                    <Link to="/News-Insights/Blog-1" >
                        <h2 className="text-md  truncate font-medium break-words">{post.title}</h2>
                    </Link>
                    <p className="text-sm truncate  text-gray-600">{post.description}</p>

                    <Button className="text-xs mr-2   bg-blue-50 p-1 px-2 rounded-4xl font-medium text-blue-700 ">
                        Jobseeker

                    </Button>
                    <Button className="text-xs  mr-2  bg-blue-50 p-1 px-2 rounded-4xl font-medium text-blue-700 ">

                        General
                    </Button>
                    <Button className="text-xs mr-2   bg-blue-50 p-1 px-2 rounded-4xl font-medium text-blue-700 ">

                        Interview
                    </Button>
                    <p className="text-sm  block text-black-400 pt-2 ">
                        <LuCalendar className='inline text-gray-500   text-lg mr-3 text-center' />
                        {post.date}</p>
                         {/* <p className=" h-5 top-78 w-5 -left-2  absolute bg-white  rounded-full border-1 border-gray-200">

     </p>
      <p className=" h-5 top-78 w-5 -right-2    z-10 absolute bg-white rounded-full border-1 border-gray-200">

     </p> */}


                </div>


            </div>
            <div className="  border-dashed flex justify-between px-3  border-t-1 text-center align-middle  h-10 "  >
                <p>
                    <TbBriefcase className='text-purple-500 inline m-3' />
                    Insight
                </p>
                <Link to="/News-Insights/Blog-1" >
                <Button className='text-center pt-2 pointer-coarse: text-blue-700  font-bold'>
                    View Details
                </Button>
                </Link>
            </div>
        </div>


    </>
    );
};

export default Insightcard;
