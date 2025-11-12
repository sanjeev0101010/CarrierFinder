import React, { useState } from 'react';
import { 
  BuildingOfficeIcon, 
  BriefcaseIcon, 
  UserGroupIcon, 
  ChartBarIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

const EmployerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data - replace with actual API data
  const dashboardData = {
    stats: {
      totalJobs: 15,
      activeJobs: 8,
      totalApplications: 124,
      newApplications: 12,
      profileViews: 347,
      interviewScheduled: 9
    },
    recentApplications: [
      {
        id: 1,
        candidate: 'John Doe',
        position: 'Frontend Developer',
        status: 'New',
        date: '2024-01-15',
        experience: '3 years'
      },
      {
        id: 2,
        candidate: 'Jane Smith',
        position: 'UI/UX Designer',
        status: 'Reviewed',
        date: '2024-01-14',
        experience: '5 years'
      },
      {
        id: 3,
        candidate: 'Mike Johnson',
        position: 'Full Stack Developer',
        status: 'Interview',
        date: '2024-01-13',
        experience: '4 years'
      }
    ],
    activeJobs: [
      {
        id: 1,
        title: 'Senior React Developer',
        applications: 24,
        views: 156,
        status: 'Active',
        posted: '5 days ago'
      },
      {
        id: 2,
        title: 'Product Designer',
        applications: 18,
        views: 89,
        status: 'Active',
        posted: '2 weeks ago'
      },
      {
        id: 3,
        title: 'Backend Engineer',
        applications: 32,
        views: 203,
        status: 'Active',
        posted: '3 days ago'
      }
    ]
  };

  const StatCard = ({ icon: Icon, title, value, change, color }) => (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '↑' : '↓'} {Math.abs(change)}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
          <Icon className={`h-8 w-8 ${color}`} />
        </div>
      </div>
    </div>
  );

  const StatusBadge = ({ status }) => {
    const statusConfig = {
      'New': 'bg-blue-100 text-blue-800',
      'Reviewed': 'bg-yellow-100 text-yellow-800',
      'Interview': 'bg-purple-100 text-purple-800',
      'Hired': 'bg-green-100 text-green-800',
      'Rejected': 'bg-red-100 text-red-800',
      'Active': 'bg-green-100 text-green-800',
      'Paused': 'bg-yellow-100 text-yellow-800',
      'Closed': 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <BuildingOfficeIcon className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Employer Dashboard</h1>
                <p className="text-gray-600">Welcome to your hiring dashboard</p>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200 flex items-center space-x-2">
              <PlusIcon className="h-5 w-5" />
              <span>Post New Job</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <StatCard
            icon={BriefcaseIcon}
            title="Total Jobs"
            value={dashboardData.stats.totalJobs}
            change={12}
            color="text-blue-600"
          />
          <StatCard
            icon={BriefcaseIcon}
            title="Active Jobs"
            value={dashboardData.stats.activeJobs}
            color="text-green-600"
          />
          <StatCard
            icon={UserGroupIcon}
            title="Total Applications"
            value={dashboardData.stats.totalApplications}
            change={8}
            color="text-purple-600"
          />
          <StatCard
            icon={ClockIcon}
            title="New Applications"
            value={dashboardData.stats.newApplications}
            color="text-orange-600"
          />
          <StatCard
            icon={EyeIcon}
            title="Profile Views"
            value={dashboardData.stats.profileViews}
            change={15}
            color="text-indigo-600"
          />
          <StatCard
            icon={CheckCircleIcon}
            title="Interviews"
            value={dashboardData.stats.interviewScheduled}
            color="text-green-600"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Recent Applications */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Applications */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
                <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                  View All →
                </button>
              </div>
              <div className="space-y-4">
                {dashboardData.recentApplications.map((application) => (
                  <div key={application.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserGroupIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{application.candidate}</h3>
                        <p className="text-gray-600 text-sm">{application.position}</p>
                        <p className="text-gray-500 text-xs">{application.experience} experience</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={application.status} />
                      <p className="text-gray-500 text-sm mt-1">{application.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Jobs */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Active Job Posts</h2>
                <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                  Manage Jobs →
                </button>
              </div>
              <div className="space-y-4">
                {dashboardData.activeJobs.map((job) => (
                  <div key={job.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-200">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900 text-lg">{job.title}</h3>
                      <StatusBadge status={job.status} />
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span>📊 {job.applications} applications</span>
                      <span>👁️ {job.views} views</span>
                      <span>📅 {job.posted}</span>
                    </div>
                    <div className="flex space-x-3 mt-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View Applications
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                        Edit Post
                      </button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                        Pause
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Analytics */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition duration-200 font-medium flex items-center space-x-3">
                  <PlusIcon className="h-5 w-5" />
                  <span>Post New Job</span>
                </button>
                <button className="w-full text-left p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition duration-200 font-medium flex items-center space-x-3">
                  <UserGroupIcon className="h-5 w-5" />
                  <span>Browse Candidates</span>
                </button>
                <button className="w-full text-left p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition duration-200 font-medium flex items-center space-x-3">
                  <ChartBarIcon className="h-5 w-5" />
                  <span>View Analytics</span>
                </button>
                <button className="w-full text-left p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition duration-200 font-medium flex items-center space-x-3">
                  <BuildingOfficeIcon className="h-5 w-5" />
                  <span>Company Profile</span>
                </button>
              </div>
            </div>

            {/* Hiring Progress */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Hiring Progress</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Frontend Developer</span>
                    <span>3/5 positions filled</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>UI/UX Designer</span>
                    <span>1/2 positions filled</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Backend Engineer</span>
                    <span>0/3 positions filled</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Interviews */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Interviews</h2>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-sm text-gray-600">Frontend Developer</p>
                  <p className="text-sm text-blue-600">Today, 2:00 PM</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-gray-900">Sarah Wilson</p>
                  <p className="text-sm text-gray-600">Product Designer</p>
                  <p className="text-sm text-green-600">Tomorrow, 10:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;