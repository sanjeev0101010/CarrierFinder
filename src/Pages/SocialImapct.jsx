import React from 'react'
import SI1 from '../assets/Images/careerfinders.co_social_impact_social_s1impact_logo.png'
import SI2 from '../assets/Images/careerfinders.co_social_impact_social-impacts2-framwork.png'
import SI3 from '../assets/Images/careerfinders.co_social_impact_socials3-impact-volunteer.png'
import SI4 from '../assets/Images/careerfinders.co_social_impact_social-impact-datas4-insights.png'
import Contactbg from '../Components/Contactbg'

const SocialImapct = () => {
    return (
        <div className=' m-2  sm:m-5  lg:m-10 xl:m-20 '>
            <div className='grid grid-cols-1  place-items-center lg:grid-cols-2  mb-8  gap-5 '>
                <div className='p-2'>
                    {/* first  */}
                    <p className='font-medium text-3xl pl-0 '>
                        Social Impact at CareerFinders
                    </p>
                    <p className=' text-sm/tight  p-2  '>
                        At CareerFinders, we see employment as more than just filling a role — it’s a way to drive meaningful change. Our platform is built to create opportunities that are fair, inclusive, and transformative, especially for individuals from underrepresented or disadvantaged backgrounds.
                        By connecting job seekers with ethical employers, we help break down barriers to employment and open pathways to long-term success. We promote equal opportunity hiring, stand firmly against discrimination, and encourage transparency throughout the recruitment process.
                        Beyond job matching, we’re committed to raising awareness about ethical hiring, reducing exploitation in digital recruitment, and empowering job seekers through education, resources, and community outreach.
                        Every match made on CareerFinders is a step toward building a more inclusive, equitable, and empowered workforce.
                    </p>


                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={SI1} alt="" />
                </div>
            </div>
            {/* second */}
            <div className='text-center  p-5 bg-blue-100 rounded-2xl'>
                <p className='font-bold text-4xl   p-2 pl-0 '>
                    How CareerFinders’ Purpose Delivers Impact

                </p>
                <p className='text-sm  p-2 pl-0 ' >
                    CareerFinders isn’t just a platform — it’s built with purpose. We focus on supporting people, promoting fairness, and helping create a better, more sustainable future. Here’s how that purpose makes a real impact.
                </p>
                <div className='grid  grid-cols-1 sm:grid-cols-2  place-items-center   mb-8   '>
                    <div className="md:m-5 m-2 flex items-center justify-center">
                        <img className=" self-center rounded-2xl" src={SI2} alt="" />
                    </div>
                    <div className='p-2'>
                        <p className='font-medium text-3xl  text-left  p-2 pl-0 '>
                            Social Impact Framework
                        </p>
                        <p className='text-sm  text-left py-2'>
                            At CareerFinders, our mission is to create a fair and accessible job market where people and businesses thrive through ethical hiring. We believe that connecting individuals to respectful, meaningful work can change lives, support communities, and fuel long-term growth.
                            By making job ads clearer and removing barriers to opportunity, we help more people find the right roles — creating a positive ripple effect across society. </p>

                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 place-items-center  lg:grid-cols-2  mb-8  gap-5 '>
                <div className='p-2'>
                    <p className='font-medium text-3xl p-2 pl-0 '>
                        CareerFinders Volunteer Program
                    </p>
                    <p className='text-sm/relaxed'>
                        At CareerFinders, we believe in creating impact beyond our digital platform. The CareerFinders Volunteer Program invites individuals—both from within our team and the broader community—to use their time and skills to support a fairer and more inclusive job market. Through this initiative, volunteers help mentor job seekers, offer resume and interview advice, lead skill development workshops, and raise awareness about ethical hiring and safe job search practices, especially in underserved communities.    </p>
                   
                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={SI3} alt="" />
                </div>
            </div>

            <div className='grid grid-cols-1  place-items-center lg:grid-cols-2  mb-8  gap-5  bg-blue-100 rounded-2xl '>
                
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={SI4} alt="" />
                </div>
                <div className='p-5'>

                    <p className='font-medium text-3xl    '>
                      Data and Insights
                    </p>
                    <p className='text-sm py-2'>
                       At CareerFinders, we’re committed to running our platform responsibly and making a positive impact through ethical and inclusive practices. Everything we do is guided by fairness, transparency, and accountability—whether we’re designing features, working with job seekers and employers, or partnering with vendors and communities. We strongly oppose exploitation and discrimination, protect user privacy, and support safe, inclusive hiring across all industries. </p>
                  
                </div>

            </div>
            <Contactbg />


        </div >
    )
}

export default SocialImapct
