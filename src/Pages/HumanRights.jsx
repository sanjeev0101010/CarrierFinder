import React from 'react'
import Hr1 from '../assets/Images/careerfinders.co_human-rights_head.png'
import Hr2 from '../assets/Images/careerfinders.co_hiring Hr2_statement.png'
import Hr3 from '../assets/Images/careerfinders.co_human-rights_candidate-security.png'
import Hr4 from '../assets/Images/careerfinders.co_human-rights4_modren-slavery.png'
import Contactbg from '../Components/Contactbg'
const HumanRights = () => {
    return (
        <div className='m-2 sm:m-5  lg:m-10 xl:m-20 '>
            <div className='grid grid-cols-1 place-items-center   lg:grid-cols-2  mb-8  gap-5 '>
                <div className='p-2'>
                    {/* first  */}
                    <p className='font-medium text-3xl pl-0 '>
                        Human Rights at Careerfinders
                    </p>
                    <p className=' text-sm/tight  p-2  '>
                        At CareerFinders, we stand for dignity, fairness, and respect in every aspect of employment. We are committed to upholding human rights across our platform—from how job listings are published to how we choose our partners.<br />

                    </p>
                    <p className=' text-sm/tight  p-2 '>We believe that everyone should have equal access to safe, ethical job opportunities—regardless of background, identity, or location.
                    </p>
                    <p className='font-medium  text-lg pl-0 my-2  '> Our Human Rights Commitment</p>
                    <ul className=' text-sm/relaxed  space-y-1 sm:pl-5  '>

                        <li>
                            We screen all job postings to ensure they’re legitimate, transparent, and free from exploitation.
                        </li>
                        <li>We monitor for any signs of forced labor or unethical recruitment practices—and take swift action to remove such risks.</li>
                        <li>
                            We work only with employers who demonstrate fair, non-discriminatory hiring practices.
                        </li>
                        <li>
                            Our vendor relationships are guided by due diligence to ensure alignment with labor rights, anti-corruption, and fair treatment.  </li>
                        <li>
                            We offer resources and guidance to help users avoid employment scams and recognize red flags in job offers.    </li>

                    </ul>

                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={Hr1} alt="" />
                </div>
            </div>
            {/* second */}
            <div className='grid grid- grid-cols-1 place-items-center  md:grid-cols-2 gap-5  mb-8   bg-blue-100 rounded-2xl '>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" self-center rounded-2xl" src={Hr2} alt="" />
                </div>
                <div className='p-2'>
                    <p className='font-bold text-2xl  p-2 pl-0 '>
                        Our Fair Hiring Statement
                    </p>
                    <p className='text-sm py-2'>
                        <span>CareerFinders</span> is committed to creating a secure and inclusive environment for job seekers. We implement checks and safeguards to ensure every listing on our platform is fair, legal, and respectful.
                    </p>
                    <p className='font-medium text-xl  p-2 pl-0 '>
                        Our Fair Hiring Principles:
                    </p>
                    <ul className=' text-sm/relaxed  space-y-1 list-disc pl-5 p-2 '>
                        <li>Job Listing Validation: Every ad is reviewed for compliance, fairness, and accuracy.</li>
                        <li>No Exploitative Roles: We don’t allow postings involving illegal job fees, forced labor, or unethical terms.</li>
                        <li>Bias-Free Language: We remove any job descriptions with discriminatory or exclusionary language.</li>
                        <li>Verified Employers Only: We partner only with legitimate, pre-screened organizations.</li>
                        <li>Governance & Oversight: A dedicated Fair Hiring Committee oversees platform ethics and hiring integrity.</li>
                    </ul>
                </div>
            </div>
            <div className='grid grid-cols-1  place-items-center  lg:grid-cols-2  mb-8  gap-5 '>
                <div className='p-2'>
                    <p className='font-bold text-2xl p-2 pl-0 '>
                        Candidate Safety at CareerFinders
                    </p>
                    <p className='text-sm/relaxed'>
                        Protecting job seekers is a top priority. Our platform is designed to defend users against fraud, phishing schemes, and misuse of their personal information.
                    </p>
                    <p className='font-medium text-xl p-2 pl-0 '>
                        How We Protect You:
                    </p>
                    <ul className=' text-sm/relaxed  space-y-1 list-disc  p-2 '>
                        <li>Only accept legal, verified job listings.</li>
                        <li>
                            Monitor and flag scams and suspicious postings.</li>
                        <li>Detect and block attempts at identity theft or financial fraud.

                        </li>
                        <li>Invest in strong cybersecurity tools and threat detection.

                        </li>
                    </ul>
                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={Hr3} alt="" />
                </div>
            </div>

            {/* <div>
            <div>
                <p>
                    Creating Transparent Job Ads

                </p>
                <p>
                    We support employers in crafting clear, inclusive, and honest job ads—and ensure they're held to the commitments they make.


                </p>
                <div>
                    <div>
                        <div>
                            <img className="h-70 rounded-2xl" src={Hr3} alt="" /> 
                            <p>
                                
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div> */}
            <div className='grid grid-cols-1 place-items-center   lg:grid-cols-2  mb-8  gap-5  bg-blue-100 rounded-2xl '>
                <div className='p-5'>

                    <p className='font-bold text-2xl   pl-0 '>
                        Preventing Modern Slavery
                    </p>
                    <p className='text-sm py-2'>
                        Modern slavery can exist even in digital recruitment environments. At Careerfinders, we take proactive steps to detect and eliminate these risks.
                    </p>
                    <p className='font-medium text-xl p-2 pl-0 '>
                        Our Commitment:
                    </p>
                    <ul className=' text-sm/relaxed  space-y-1 list-disc  p-2 pl-0'>
                        <li>Follow the UN Guiding Principles on Business and Human Rights.

                        </li>
                        <li>Focus on high-risk sectors and supply chains.

                        </li>
                        <li>Apply thorough due diligence and take corrective action when needed.

                        </li>
                        <li>Promote transparency, informed consent, and fair treatment for all workers.

                        </li>
                    </ul>
                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={Hr4} alt="" />
                </div>

            </div>
            <Contactbg/>


        </div >
    )
}

export default HumanRights
