import React from 'react'
import Contactbg from '../Components/Contactbg'
import B1 from '../assets/Images/careerfinders.co_responsible_business1_responsible-business.png'
import B2 from '../assets/Images/careerfinders.co_responsible_business2_business-workplace.png'
import B3 from '../assets/Images/careerfinders.co_responsible_business3_whistleblower_protection.png' // rename file to remove space
import B4 from '../assets/Images/careerfinders.co_responsible_business4_anti-bribery-corruption.png'
import B5 from '../assets/Images/careerfinders.co_responsible_business5_conflicts_interest.png'
import B6 from '../assets/Images/careerfinders.co_responsible_business6_customer_support.png'

const Business = () => {
  return (
    <>
      <div className="m-5 lg:m-10 xl:m-20">

        {/* Section 1 */}
        <div className="grid grid-cols-1 place-items-center lg:grid-cols-2 mb-8 gap-5">
          <div className="p-2">
            <p className="font-medium text-3xl">Ethical Business Practices at CareerFinders</p>
            <p className="text-sm  mt-3   p-2">
              At CareerFinders, integrity, transparency, and accountability are at the core of how we operate.
              We’re committed to running our business responsibly — guided by ethical principles that build
              lasting trust with job seekers, employers, and partners alike.
            </p>
          </div>
          <div className="md:m-5 m-2 flex items-center justify-center">
            <img className="rounded-2xl" src={B1} alt="Ethical Business" />
          </div>
        </div>

        {/* Section 2 */}
        <div className="grid grid-cols-1 place-items-center lg:grid-cols-2 mb-8 gap-5">
          <div className="md:m-5 m-2 flex items-center justify-center">
            <img className="rounded-2xl" src={B2} alt="Code of Conduct" />
          </div>
          <div className="p-2">
            <p className="font-medium text-3xl">Code of Conduct & Workplace Standards</p>
            <p className="text-sm  mt-3  p-2">
              We hold ourselves to high standards of professionalism. Our Code of Conduct outlines the behavior
              expected from every team member when engaging with users, clients, and colleagues. These expectations
              are reinforced through detailed workplace policies that promote fairness, inclusion, and mutual respect.
            </p>
          </div>
        </div>

        {/* Section 3 - Acting Responsibly */}
        <div className="p-5 my-15 rounded-2xl">
          <p className="font-medium text-4xl text-center">Acting Responsibly at Every Level</p>
        </div>

        {/* Scroll Cards */}
       
          <div className="grid  grid-cols-1 md:grid-cols-2 gap-5  ">

            <div className=" snap-center">
              <img src={B3} className="rounded-2xl h-65 w-full" alt="Whistleblower Protection" />
              <p className="text-lg font-medium p-2">Whistleblower Protection</p>
              <p className="text-sm p-2">
                We foster a culture of openness where individuals can safely report concerns. Our Whistleblower Policy
                ensures confidentiality and safeguards against retaliation for those who raise genuine issues.
              </p>
            </div>

            <div className=" snap-center">
              <img src={B4} className="rounded-2xl h-65 w-full" alt="Anti-Bribery" />
              <p className="text-lg font-medium p-2">Anti-Bribery and Corruption</p>
              <p className="text-sm p-2">
                CareerFinders maintains full compliance with Australian anti-corruption laws. We apply a strict
                zero-tolerance stance toward bribery and enforce robust controls when working with clients,
                vendors, and public stakeholders.
              </p>
            </div>

            <div className=" snap-center">
              <img src={B5} className="rounded-2xl h-65 w-full" alt="Conflict Management" />
              <p className="text-lg font-medium p-2">Managing Conflicts of Interest</p>
              <p className="text-sm p-2">
                We require all team members to declare potential conflicts that may impact their judgment.
                Clear policies guide how these are addressed, promoting fairness and ethical decision-making
                throughout the business.
              </p>
            </div>
        
        </div>

        {/* Section 4 - Support */}
        <div className="grid grid-cols-1 place-items-center lg:grid-cols-2 mb-4 md:mb-8 gap-5">
          <div className="md:m-5 m-2 flex items-center justify-center">
            <img className="rounded-2xl" src={B6} alt="Support" />
          </div>
          <div className="p-2">
            <p className="font-medium text-3xl">Support You Can Count On</p>
            <p className="text-sm mt-3  p-2">
              We offer local, reliable support to both job seekers and employers across Australia. Our team is trained
              to respond quickly and effectively via email or our dedicated support portal — because great service is
              part of the promise we make to every user.
            </p>
          </div>
        </div>

        {/* Section 5 - Environmental Impact */}
        <div className="grid grid-cols-1  mb-8">
          <div className="p-2">
            <p className="font-medium  text-center  text-3xl md:text-4xl mb-2  p-2">Resilience, Governance & Operational Integrity</p>

            <ul className="space-y-3 text-sm">
              <li><p className='font-medium text-2xl mb-2 md:mb-3 '>Business Continuity & Crisis Management
              </p>
                <p>We have a comprehensive Business Continuity Plan in place to minimize disruption in times of crisis. Our systems are designed to ensure reliability, with strong support structures for both staff and users — even in challenging situations.
                </p></li>
              <li><p className='font-medium text-2xl mb-2 md:mb-3 '>Ethical Procurement</p>
                <p>All vendors and partners are assessed through fair, transparent sourcing practices. We require third-party providers to meet the standards set out in our Supplier Code of Conduct, covering human rights, safety, labor ethics, and environmental responsibility.</p></li>
              <li><p className='font-medium text-2xl mb-2 md:mb-3 '>Strong Corporate Governance</p>
                <p>Our governance model includes well-defined policies, ongoing risk assessments, and clear accountability across operations. We follow all relevant Australian corporate compliance requirements, ensuring regular oversight, reporting, and operational integrity.</p></li>


            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <Contactbg />
      </div>
    </>
  )
}

export default Business
