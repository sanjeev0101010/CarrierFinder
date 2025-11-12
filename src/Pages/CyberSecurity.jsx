import React from 'react'
import CS2 from '../assets/Images/careerfinders.co_cyber-security_cyber-securitycs2-Include.png'
import CS1 from '../assets/Images/careerfinders.co_cyber-securityCs1-cybersecurity.png'
import Contactbg from '../Components/Contactbg'

const CyberSecurity = () => {
    return (
        <div className='  m-2 sm:m-5  lg:m-10 xl:m-20 '>
            <div className='grid grid-cols-1  place-items-center lg:grid-cols-2  mb-8  gap-5 '>
                <div className='p-3'>
                    {/* first  */}
                    <p className='font-medium text-3xl pl-0 '>
                        Data Privacy & Cybersecurity at Careerfinders
                    </p>
                    <p className=' text-sm  p-2  '>
                        At <b>CareerFinders</b>, protecting your privacy and safeguarding your data is a responsibility we take seriously. Whether you're searching for a new role or hiring your next team member, you trust us with sensitive information — and we work hard to ensure that trust is never compromised. </p>
                    <p className='text-sm  p-2 pl-0 ' >Our platform is built with security at its core. From encrypted data storage and secure logins to strong governance policies, we’ve implemented advanced systems to keep your personal and business information safe and used only for its intended purpose.</p>
                    <p className='text-sm  p-2 pl-0 ' >Your information is never shared without your permission. We enforce strict access controls and uphold confidentiality across all aspects of your job search and recruitment activities.</p>

                    <p className='text-sm  p-2 pl-0 ' >At <b>CareerFinders</b>, privacy isn’t just a checkbox — it’s a commitment we stand by every day.</p>
                </div>
                <div className="md:m-5 m-2 flex items-center justify-center">
                    <img className=" rounded-2xl" src={CS1} alt="" />
                </div>
            </div>
            {/* second */}
            <div className=' p-5 my-15 rounded-2xl'>
<p className='font-medium text-4xl  text-center  p-2 pl-0 '>
                    How We Use Data at CareerFinders

                </p>
                <p className='text-sm  text-center p-2 pl-0 ' >
                    At CareerFinders, we use data to enhance your experience and deliver better results — whether you're searching for a job or hiring talent. We analyze how users interact with our platform to improve performance, personalize job suggestions, and optimize recruitment outcomes. </p>
                
  </div>

                <div className='grid   grid-cols-1 md:grid-cols-2  place-items-center   mb-8   '>
                    <div className="md:m-5 m-2 flex items-center justify-center">
                        <img className=" self-center rounded-2xl" src={CS2} alt="" />
                    </div>
                    <div className='p-2'>
                        <p className='font-medium text-3xl p-2 pl-0 '>

                            Cybersecurity at Careerfinders
                        </p>
                        <p className='text-sm   py-2'>
                            We understand that security is critical in today’s digital world. That’s why we take a proactive, layered approach to protecting your information from cyber threats.</p>
                        <p className='text-lg py-2 font-bold'>Our Security Measures Include:</p>
                        <ul className='list-disc text-sm space-y-1 pl-5 '>
                            <li><b>Proactive Threat Detection:</b> Our systems are continuously monitored to identify unusual activity or vulnerabilities before they become a problem.</li>
                            <li> <b>Ongoing System Updates: </b>We regularly upgrade our infrastructure to defend against new and evolving security risks.</li>
                            <li> <b>24/7 Monitoring:</b> With the help of expert security partners, we maintain constant oversight to quickly detect and respond to any suspicious behavior.</li>
                            <li> <b>Incident Response Preparedness:</b> We have a robust plan in place to handle potential breaches — designed to act fast, minimize impact, and keep your data secure.</li>
                        </ul>
                    </div>
                </div>
          

            <div className='grid grid-cols-1 place-items-center   '>
                <div className='p-2'>
                    <p className='font-medium text-3xl p-2 pl-0 '>
                        Our Approach to Privacy
                    </p>
                    <p className='text-sm/loose py-3 sm:py-5'>
                        We believe in transparency and accountability. Our [Privacy Policy] clearly explains what personal data we collect, how we use it, and the steps we take to protect it.  </p>

                    <p className='text-sm/loose pb-3  sm:pb-5'>
                        We also offer practical tools and tips to help users stay safe online, including guidance on secure job searches and account protection.</p>
                    <p className='text-lg font-bold my-5 '>Core Privacy Principles:</p>
                    <ul className='list-disc text-sm/relaxed pl-5 mb-2 space-y-1'>
                        <li>We only collect the data we need to improve your experience.</li>
                        <li>Usage insights are anonymized and used to enhance platform performance.</li>
                        <li>We never sell your personal data — ever.</li>
                        <li>Information is only shared when legally required or explicitly stated in our privacy terms.</li>
                    </ul>
                </div>

            </div>


            <Contactbg />


        </div >
    )
}

export default CyberSecurity
