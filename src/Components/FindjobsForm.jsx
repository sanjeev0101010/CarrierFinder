import React, { useState } from "react";
import { FaFilePdf } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import jobData from "../JobData";

const FindJobsForm = () => {
  const [resume, setResume] = useState(null);
  const [filters, setFilters] = useState({
    titles: [],
    countries: [],
    states: [],
    cities: [],
    experience: [],
    jobTypes: [],
    shifts: [],
    careerLevels: [],
    degreeLevels: [],
    industries: [],
    skills: [],
    companies: [],
    salaryFrom: "",
    salaryTo: "",
  });

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file) setResume(file);
  };

  const handleCheckbox = (category, value) => {
    setFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Resume:", resume);
    console.log("Filters:", filters);
      setResume(null);
      setFilters({
    titles: [],
    countries: [],
    states: [],
    cities: [],
    experience: [],
    jobTypes: [],
    shifts: [],
    careerLevels: [],
    degreeLevels: [],
    industries: [],
    skills: [],
    companies: [],
    salaryFrom: "",
    salaryTo: "",
  });
    alert("Form submitted!");
  };

  const filterSections = [
    { key: "titles", label: "Jobs By Title" },
    { key: "countries", label: "Jobs By Country" },
    { key: "states", label: "Jobs By State" },
    { key: "cities", label: "Jobs By City" },
    { key: "experience", label: "Jobs By Experience" },
    { key: "jobTypes", label: "Jobs By Job Type" },
    { key: "shifts", label: "Jobs By Job Shift" },
    { key: "careerLevels", label: "Jobs By Career Level" },
    { key: "degreeLevels", label: "Jobs By Degree Level" },
    { key: "industries", label: "Jobs By Industry" },
    { key: "skills", label: "Jobs By Skill" },
    { key: "companies", label: "Jobs By Company" },
  ];

  return (
    <div className="w-full md:max-w-sm mb-10 xl:mx-10 bg-white p-5 shadow-lg rounded-2xl">
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Resume Upload */}
        <label className="flex items-center justify-center font-bold text-2xl bg-blue-700 text-white p-3 rounded-xl cursor-pointer hover:bg-blue-800 transition">
          <FaFilePdf className="mr-2" />
          {resume ? resume.name : "Upload Resume"}
          <input type="file" className="hidden" onChange={handleResumeChange} />
        </label>

        {/* Dynamic filter sections */}
        {filterSections.map(({ key, label }) => (
          <div
          className="border-b-1 border-gray-300  pb-1   "
           key={key}>
            <p className="text-md font-medium mb-2">{label}</p>
            {jobData[key].map((item, index) => (
              <label
                key={index}
                className="flex items-center  p-2 text-sm gap-2  cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-5 h-5 border-2 border-gray-400 rounded-sm"
                  checked={filters[key].includes(item)}
                  onChange={() => handleCheckbox(key, item)}
                />
                {item}
              </label>
            ))}
          </div>
        ))}

        {/* Salary Inputs */}
        <div className="mt-3">
          <p className="font-bold text-md">Salary Range</p>
          <input
            className="p-2 mt-3 border w-40 mr-5 inline"
            type="text"
            name="salaryFrom"
            value={filters.salaryFrom}
            onChange={handleInputChange}
            placeholder="Salary From"
          />
          <input
            className="p-2 border w-40 inline"
            type="text"
            name="salaryTo"
            value={filters.salaryTo}
            onChange={handleInputChange}
            placeholder="Salary To"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-800 font-bold text-md text-white py-2 hover:bg-blue-700 transition"
        >
          <FaSearch className="inline mr-2" /> SEARCH JOBS
        </button>
      </form>

      
    </div>
  );
};

export default FindJobsForm;
