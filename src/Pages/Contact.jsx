import React from 'react'
import ContactImage from '../assets/Images/careerfinders.co_contactus_contact-us.png'
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { Button } from '@headlessui/react'
const Contact = () => {


    const handleForm=()=>{



    }
    
    return (
       <>
      <div className="mx-5 sm:mx-10 lg:mx-20 my-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text Section */}
          <div className="space-y-3">
            <p className="text-3xl md:text-4xl font-semibold">Contact Us</p>
            <p className="text-sm md:text-base text-gray-700">
              We’re here to support you. Whether you’re a job seeker, employer,
              partner, or member of the media, feel free to get in touch. At
              <span className="font-semibold text-blue-700"> CareerFinders</span>,
              we’re dedicated to providing timely, helpful assistance to ensure
              you get the answers and resources you need.
            </p>
          </div>

          {/* Image Section */}
          <div className="flex justify-center">
            <img
              className="h-60 sm:h-72 md:h-80 lg:h-96 rounded-2xl object-cover"
              src={ContactImage}
              alt="Contact"
            />
          </div>
        </div>

        {/* Contact Details */}
        <div className="text-center mt-16 space-y-4">
          <p className="text-2xl md:text-3xl font-semibold pb-2">
            Reach Out to Us
          </p>

          <div>
            <p className="text-lg font-medium">General Enquiries</p>
            <p className="text-sm text-gray-700">
              Have questions about how CareerFinders works, job postings, or
              employer services? Email us at:
              <span className="font-semibold text-blue-700">
                {" "}
                info@careerfinders.co
              </span>
            </p>
          </div>

          <div>
            <p className="text-lg font-medium">Media & Investor Relations</p>
            <p className="text-sm text-gray-700">
              For press interviews, media requests, or investment opportunities:
            </p>
            <p className="text-lg font-semibold text-blue-700">
              info@careerfinders.co
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="mt-16 p-5 sm:p-8 md:p-12 lg:mx-20 bg-gray-50 rounded-2xl shadow-md">
          <h2 className="text-2xl md:text-4xl font-semibold text-black">
            Send Us a Message
          </h2>

          <form
            onSubmit={handleForm}
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-black">
                First Name
              </label>
              <input
                type="text"
                placeholder="First Name"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base text-black placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-black">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Last Name"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base text-black placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-black">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base text-black placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-black">
                Phone (optional)
              </label>
              <input
                type="text"
                placeholder="Phone Number"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base text-black placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-black">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Write your message here..."
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base text-black placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              ></textarea>
            </div>

            {/* Footer Note + Button */}
            <div className="sm:col-span-2 text-sm text-gray-700">
              <p>
                By providing your personal information, you agree to the{" "}
                <a
                  href="#"
                  className="text-blue-700 border-b border-blue-700 hover:text-blue-800"
                >
                  Collection Notice
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="text-blue-700 border-b border-blue-700 hover:text-blue-800"
                >
                  Privacy Policy
                </a>
                . You can unsubscribe at any time.
              </p>
              <Button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 px-6 py-3 mt-4 text-white rounded-md font-semibold"
              >
                Submit
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
    )
}

export default Contact
