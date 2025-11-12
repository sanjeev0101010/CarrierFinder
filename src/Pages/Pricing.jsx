import React from 'react';
import PriceData from '../PriceData';
import PrincingCard from '../Components/PrincingCard';
import AboutHeader from '../Components/AboutHeader'; // ✅ Make sure this exists

const Pricing = () => {
  return (
    <div className="min-h-screen bg-gray-50">
    
    


      <div className=' pt-10 md:pt-20 p-2 '>
        <p className='text-3xl font-bold text-blue-700 text-center'>Post Jobs Seamlessly on CareerFinder</p>
        <p className=' text-gray-700 text-sm  mt-2 text-center'>Attract qualified candidates with simple, flexible plans on India’s trusted hiring platform.</p>
      </div>

      {/* ✅ Pricing cards section */}
      <div className=" mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-2 sm:p-5 md:p-10">
        {PriceData.map((plan, index) => (
          <div
            key={index}
            className="border  border-gray-300 p-5 rounded-xl shadow-md hover:shadow-2xl transition-transform duration-300 hover:-translate-y-1 bg-white"
          >
            <PrincingCard
              Offer={plan.Offer}
              AUD={plan.AUD}
              Display={plan.Display}
            />
          </div>
        ))}
      </div>

      <div className='sm:m-10  m-3 space-y-1'>
        <p className='text-3xl mb-2 font-bold text-black'>
            Please Note:-
        </p>
        <p className='text-sm'>✔ Subscription will not be renewed automatically after expiration.</p>
        <p className='text-sm'>✔ Content of this website is for personal use only and not for commercial or private distribution.

</p>
      </div>
    </div>
  );
};

export default Pricing;
