// components/JobCard.js
import React from 'react';

const JobCard = ({ title, company, location, salary, type, experience, skills, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
      {/* Job Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
          <p className="text-gray-700 font-medium">{company}</p>
        </div>
        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
          {type}
        </span>
      </div>

      {/* Job Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600 text-sm">
          <span className="mr-2">📍</span>
          {location}
        </div>
        <div className="flex items-center text-gray-600 text-sm">
          <span className="mr-2">💰</span>
          {salary}
        </div>
        <div className="flex items-center text-gray-600 text-sm">
          <span className="mr-2">🎯</span>
          {experience} experience
        </div>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-6 line-clamp-2">
        {description}
      </p>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
          Apply Now
        </button>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
          Save
        </button>
      </div>
    </div>
  );
};

export default JobCard;