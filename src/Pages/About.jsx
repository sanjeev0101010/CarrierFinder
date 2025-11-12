import React from 'react'
import AboutHeader from '../Components/AboutHeader'
import about1 from "../assets/Images/careerfinders.co_about_headoffice_logo.png";
import about2 from "../assets/Images/careerfinders.co_about_map.png";
import about3 from "../assets/Images/careerfinders.co_about_ips_global.png";
import aboutBg from "../assets/Images/Contact.png";
import { useNavigate } from 'react-router-dom';
const AboutUs = () => {
  const navigation =useNavigate()
  return (
    <>
    
      
      {/* Section 1 */}
      <section className="flex flex-col mt-10 md:flex-row items-center justify-between gap-6 md:gap-10 mx-8 xl:mx-20 lg:mx-10">
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">About Careerfinders</h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            At Careerfinders, we believe a job is more than a paycheck — it's a stepping stone toward your future.
            That's why our platform goes beyond the basics of job searching, helping people discover fulfilling career
            paths while enabling Australian businesses to find the right talent to grow and thrive.
            <br/><br/>
            Whether you're kickstarting your career, making a shift, or hiring your next game-changer, Careerfinders is
            built to support you at every stage. We connect individuals with roles that match their skills,
            aspirations, and passions — and give employers powerful tools to reach, engage, and retain the best
            candidates.
            <br/><br/>
            We're not just a digital platform — we're built around people. With intuitive features, a clean user
            experience, and real insight into Australia's job market, Careerfinders makes hiring and job hunting smoother,
            smarter, and more human.
            <br/><br/>
            Because at Careerfinders, we're not just helping you find a job — we're helping you shape your future.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={about1}
            alt="Careerfinders head office"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
      </section>

      {/* Section 2 */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 md:gap-10 mx-8 my-16 xl:mx-20 lg:mx-10">
        <div className="md:w-1/2">
          <img 
            src={about2} 
            alt="IPS Global locations map" 
            className="rounded-2xl shadow-lg w-full object-cover" 
          />
        </div>
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">Overview</h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Established in 2022 and based in Melbourne, Australia, IPS Global – International Placed Student is a
            workforce solutions company focused on closing the gap between education and employment.
            <br/><br/>
            Our mission is to empower students and recent graduates by connecting them with valuable work experiences
            and long-term career opportunities.
            <br/><br/>
            By collaborating with employers, training providers, and educational institutions, IPS Global helps turn
            academic knowledge into real-world success. With a global outlook and strong local understanding, we've
            quickly built a reputation as a reliable partner for international talent placement, career guidance, and
            recruitment support.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 mx-8 my-16 xl:mx-20 lg:mx-10">
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">Careerfinders – A Division of IPS Global</h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Careerfinders was launched as part of IPS Global's commitment to advancing the Australian employment
            landscape. Built to bridge the gap between job seekers and employers, Careerfinders uses smart,
            user-friendly technology and a human-centric approach to make job matching more effective, hiring more
            efficient, and careers more meaningful.
            <br/><br/>
            With a clean interface and real-time listings, Careerfinders goes beyond the role of a typical job board —
            it's a career partner for individuals and a reliable recruitment solution for businesses.
          </p>
        </div>
        <div className="md:w-1/2">
          <img 
            src={about3} 
            alt="IPS Global division" 
            className="rounded-2xl shadow-lg w-full object-cover" 
          />
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="text-center my-16 px-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Sustainability</h1>
        <p className="text-gray-600 mb-6 leading-relaxed max-w-4xl mx-auto text-sm">
          At Careerfinders, we're committed to operating in a sustainable way with a focus on the long-term.
          This includes a commitment to have a positive impact on the communities in which we operate.
        </p>
        <button onClick={()=> navigation("/About-Us/Sustainability")} className="border border-blue-700 text-blue-700 px-6 py-2 rounded-lg font-medium hover:bg-blue-700 hover:text-white transition duration-300">
          Read More...
        </button>
      </section>

      {/* Background Image Section */}
      <div className="flex justify-center my-16 md:px-8">
        <img
        onClick={()=> navigation("/About-Us/Contact-Us")}
          src={aboutBg}
          alt="Careerfinders contact background"
          className="w-full md:max-w-6xl h-40 md:h-60 rounded-xl shadow-md "
        />
      </div>
    </>
  )
}

export default AboutUs