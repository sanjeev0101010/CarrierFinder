import React from 'react'
import Contactbg from '../Components/Contactbg'
import E1 from '../assets/Images/careerfinders.co_environment_enviroment-responsibility.png'
import E2 from '../assets/Images/careerfinders.co_build-E2.1partnership.png'
import E3 from '../assets/Images/careerfinders.co_encourage E2.2-remote-work.png'
import E4 from '../assets/Images/careerfinders.co_ E2.3eliminate-paper-waste.png'
import E5 from '../assets/Images/careerfinders.co_E2.4.environmental-awareness.png'
import E6 from '../assets/Images/careerfinders.coE2.5_reduce-carbon-emission.png'



const Enviorment = () => {
  return (
    <>
      <div className=' m-5  lg:m-10 xl:m-20 '>
        <div className='grid grid-cols-1  place-items-center lg:grid-cols-2  mb-8  gap-5 '>
          <div className='p-2'>
            {/* first  */}
            <p className='font-medium text-3xl pl-0 '>
              Environmental Responsibility
            </p>
            <p className=' text-sm  p-2  '>
              At CareerFinders, we understand the urgency of addressing climate change and our role in building a more sustainable future. We’re committed to reducing our environmental impact and supporting the global shift toward a low-carbon economy. </p>
            <p className='text-sm  p-2 pl-0 ' >Our efforts focus on integrating sustainable practices into everything we do — from how we operate to how we engage with users and partners. By improving energy efficiency, cutting down on waste, and promoting mindful use of resources, we aim to be a responsible digital business that contributes positively to environmental wellbeing.</p>
            <p className='text-sm  p-2 pl-0 ' >We believe that taking care of the planet also strengthens the communities and industries we support.</p>
          </div>
          <div className="md:m-5 m-2 flex items-center justify-center">
            <img classNam className=' rounded-2xl ' e=" rounded-2xl" src={E1} alt="" />
          </div>
        </div>
        {/* second */}
        <div className=' p-5  my-5 sm:my-10 md:my-15 rounded-2xl'>
          <p className='font-medium text-4xl  text-center  p-2 pl-0 '>
            Our Sustainability Goals

          </p>
          <p className='text-sm  text-center p-2 pl-0 ' >
            We’re committed to making meaningful progress through measurable actions. Here are the core environmental targets guiding our journey. </p>
        </div>

        <div className="grid  grid-cols-1 md:grid-cols-2 gap-5  ">
          

            <div className="snap-center">
              <img src={E2}
                className=' rounded-2xl h-65 w-full  ' alt="" />
              <p className='text-lg font-medium p-2 '>Build Sustainable Partnerships</p>
              <p className='text-sm  p-2 '> Collaborate with suppliers who align with our environmental values and monitor their
                compliance through our Supplier Code of Conduct.</p>
            </div>
            <div className="snap-center">
              <img src={E3} className=' rounded-2xl h-65 w-full ' alt="" />
              <p className='text-lg font-medium p-2 ' >Encourage Remote Work</p>
              <p  className='text-sm  p-2 '>Support flexible, remote work options to reduce commuting-related emissions and promote a
                healthy work-life balance for our team.</p>
            </div>
            <div className="snap-center">
              <img src={E5} className=' rounded-2xl h-65 w-full ' alt="" />
              <p className='text-lg font-medium p-2 '>Raise Environmental Awareness</p>
              <p  className='text-sm  p-2 '> Educate both staff and users on sustainable habits through resources, internal
                initiatives, and awareness campaigns that encourage responsible digital behaviors.</p>
            </div>
            <div className="snap-center">
              <img src={E6} className=' rounded-2xl h-65 w-full ' alt="" />
              <p className='text-lg font-medium p-2 '>Reduce Carbon Emissions</p>
              <p  className='text-sm  p-2 '>Cut operational greenhouse gas emissions by 20% within 3 years by leveraging
                energy-efficient technologies and sustainable cloud infrastructure.</p>
            </div>
            <div className="snap-center">
              <img src={E4} className=' rounded-2xl h-65 w-full ' alt="" />
              <p className='text-lg font-medium p-2 '>Eliminate Paper Waste</p>
              <p  className='text-sm  p-2 '>Maintain a 100% digital workflow for all job listings and applications, avoiding
                unnecessary printing and promoting paperless operations.</p>
            </div>
   
        </div>


        <div className='grid  grid-cols-1    mb-8   '>
          <div className='p-2'>
            <p className='font-medium text-3xl p-2 pl-0 '>

              Environmental Impact Reporting
            </p>
            <p className='text-sm   py-2'>
              To maintain transparency and accountability, Careerfinders plans to publish an Annual Environmental Impact Report highlighting:</p>

            <ul className='list-disc text-sm space-y-1'>
              <li>Energy consumption and efficiency improvements.</li>
              <li>Carbon emissions data and reduction progress.</li>
              <li>Waste reduction achievements, including paper savings.</li>
              <li> Sustainable procurement and supplier compliance.</li>
              <li> Community engagement and environmental initiatives.</li>
            </ul>
          </div>
        </div>

        <Contactbg />

      </div >

    </>
  )
}

export default Enviorment
