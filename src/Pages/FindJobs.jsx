// pages/FindJobs.js
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import JobCard from '../Components/FindJobsCards';
import { allJobs } from '../AllJobsData';
import FindJobsFrom from '../Components/FindjobsForm';


const FindJobs = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(allJobs);

  // Get search query from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams.get('search');

    if (searchParam) {
      setSearchQuery(searchParam);
      filterJobs(searchParam);
    } else {
      setFilteredJobs(allJobs);
    }
  }, [location.search]);

  // Filter jobs based on search query
  const filterJobs = (query) => {
    const lowercasedQuery = query.toLowerCase();
    const filtered = allJobs.filter(job =>
      job.title.toLowerCase().includes(lowercasedQuery) ||
      job.company.toLowerCase().includes(lowercasedQuery) ||
      job.skills.some(skill => skill.toLowerCase().includes(lowercasedQuery)) ||
      job.location.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredJobs(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className='flex '>
        {/* <div className='hidden md:flex'>
          <FindJobsFrom />
        </div> */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {searchQuery ? `Search Results for "${searchQuery}"` : "All Job Listings"}
            </h1>
            <p className="text-gray-600">
              {filteredJobs.length} jobs found
            </p>
          </div>



          {/* Search Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                title={job.title}
                company={job.company}
                location={job.location}
                salary={job.salary}
                type={job.type}
                experience={job.experience}
                skills={job.skills}
                description={job.description}
              />
            ))}
          </div>




          {/* No Results Message */}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No jobs found for "{searchQuery}"
              </h3>
              <p className="text-gray-600">
                Try different keywords or browse all available positions
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default FindJobs;