import React from "react";
import Searchboy from '../assets/Images/searchboy.png'
import  InsightScroll from './InsightScroll'
const JobBlog = () => {
  return (
    <div className="  flex  flex-col md:flex-row   lg:mx-20 ">
      <div className=" md:max-w-3/10  space-y-6" >
      <p className="text-2xl font-bold text-center ">What job seekers and employers need to know—today.</p>
        <img 
          src={Searchboy} 
          alt="Search boy illustration" 
          className=" h-70 mx-auto object-contain "
        />
      </div>
    <InsightScroll/>

     
    </div>
  );
};

export default JobBlog;

