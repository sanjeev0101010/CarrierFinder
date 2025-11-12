import React from 'react'
import EmpFilter from '../Components/EmpFilter'
import EmployesCard from '../Components/EmployesCard'
import CompanyData from '../Company-Data'

const Empolye = () => {
  return (
    <>
      <div>
        <p className='text-center font-bold text-2xl py-6 w-full bg-blue-200'>Get hired in most high rated companies.</p>
      </div>
      <div className='sm:flex my-10'>

        <div className="max-w-full sm:min-w-75">
          <EmpFilter />
        </div>
        <div className='w-full   p-2 grid  md:grid-cols-2 xl:grid-cols-3 gap-5 '>

          {CompanyData.map((card) => (
            <div
              key={card.id}
              className="min-w-auto  justify-items-center"
            >
              <EmployesCard
                name={card.name}
                image={card.image}
                description={card.description}
                location={card.location}
              />
            </div>
          ))}

        </div>
      </div>

    </>
  )
}

export default Empolye
