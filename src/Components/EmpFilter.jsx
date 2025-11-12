import { React, useState } from 'react'
import { FaSearch } from 'react-icons/fa';
import EmployeesData from '../Empdata'

const EmpFilter = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedRoles, setSelectedRoles] = useState([]);

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);

  }
  const handleStateChange = (e) => {
    setSelectedState(e.target.value);

  }
  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);

  }
  const handleRolesChange = (e) => {
    setSelectedRoles(e.target.value);

  }
  const filteredStates =
    selectedCountry && EmployeesData[selectedCountry]?.states;

  // Get cities for selected state
  const filteredCities =
    selectedState && filteredStates[selectedState];

  // Roles
  const roles = EmployeesData.Roles;



  return (


    <>
      <div className=' p-3  mx-2 md:mx-5 bg-blue-200 rounded-lg'>
        <form className="flex flex-col gap-4">
          {/* Country */}
          <div>
            <label className="block font-medium mb-1">Country</label>
            <select
              className="w-full border p-2 bg-white rounded"
              value={selectedCountry}
              onChange={handleCountryChange}
            >
              <option value="">Select Country</option>
              {Object.keys(EmployeesData)
                .filter((key) => key !== "Roles")
                .map((country) => (
                  <option key={country} value={country}>
                    {country.replace("_", " ")}
                  </option>
                ))}
            </select>
          </div>

          {/* State */}
          {selectedCountry && (
            <div>
              <label className="block font-medium mb-1">State</label>
              <select
                className="w-full border bg-white p-2 rounded"
                value={selectedState}
                onChange={handleStateChange}
              >
                <option value="">Select State</option>
                {Object.keys(filteredStates || {}).map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* City */}
          {selectedState && (
            <div>
              <label className="block font-medium mb-1">City</label>
              <select
                className="w-full border bg-white p-2 rounded"
                value={selectedCity}
                onChange={handleCityChange}
              >
                <option value="">Select City</option>
                {filteredCities?.map((city, index) => (
                  <option key={index} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Roles */}
          {roles && (
            <div>
              <label className="block font-medium mb-1">Roles</label>
              <div className="grid grid-cols-1 gap-2">
                {roles.map((role, index) => (
                  <label key={index} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-5 h-5 border-2 border-gray-400 rounded-sm"
                      checked={selectedRoles.includes(role)}
                      onChange={() => handleRolesChange(role)}
                    />
                    {role}
                  </label>
                ))}
              </div>
            </div>
          )}
          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-800 font-bold text-md text-white py-2 hover:bg-blue-700 transition"
          >
            <FaSearch className="inline mr-2" /> SEARCH JOBS
          </button>
        </form>
      </div>
    </>
  )
}

export default EmpFilter
