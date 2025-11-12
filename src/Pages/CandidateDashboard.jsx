import React from 'react'
import { UserCircleIcon } from '@heroicons/react/16/solid'

const CandidateDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <UserCircleIcon className="h-20 w-20 text-blue-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">Candidate Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's your job search overview.</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Member since</p>
            <p className="font-semibold text-gray-900">Jan 2024</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Applications Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
          <div className="text-gray-600 font-medium">Applications Sent</div>
          <div className="text-sm text-green-600 mt-2">↑ 3 this week</div>
        </div>

        {/* Interviews Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">3</div>
          <div className="text-gray-600 font-medium">Interviews</div>
          <div className="text-sm text-green-600 mt-2">↑ 1 this week</div>
        </div>

        {/* Profile Views Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">47</div>
          <div className="text-gray-600 font-medium">Profile Views</div>
          <div className="text-sm text-green-600 mt-2">↑ 12 this week</div>
        </div>

        {/* Saved Jobs Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">8</div>
          <div className="text-gray-600 font-medium">Saved Jobs</div>
          <div className="text-sm text-gray-600 mt-2">No change</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Applications</h2>
          <div className="space-y-4">
            {[
              { company: "Tech Corp", position: "Frontend Developer", status: "Under Review", date: "2 days ago" },
              { company: "Design Co", position: "UI/UX Designer", status: "Interview", date: "1 week ago" },
              { company: "Startup Inc", position: "React Developer", status: "Applied", date: "1 week ago" }
            ].map((job, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200">
                <div>
                  <h3 className="font-semibold text-gray-900">{job.position}</h3>
                  <p className="text-gray-600 text-sm">{job.company}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    job.status === 'Interview' ? 'bg-green-100 text-green-800' :
                    job.status === 'Under Review' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {job.status}
                  </span>
                  <p className="text-gray-500 text-sm mt-1">{job.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Profile */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition duration-200 font-medium">
                Update Profile
              </button>
              <button className="w-full text-left p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition duration-200 font-medium">
                Search Jobs
              </button>
              <button className="w-full text-left p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition duration-200 font-medium">
                Upload Resume
              </button>
              <button className="w-full text-left p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition duration-200 font-medium">
                Settings
              </button>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Completion</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Overall Profile</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Personal Info</span>
                  <span className="text-green-600">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Work Experience</span>
                  <span className="text-yellow-600">!</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Education</span>
                  <span className="text-green-600">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Skills</span>
                  <span className="text-yellow-600">!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandidateDashboard
