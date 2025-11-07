import { useEffect, useState } from 'react';
import { userAPI, videoAPI } from '../../services/api';
import { Loading } from '../common/Loading';

export const AdminStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Get user count
        const usersResponse = await userAPI.getAllUsers();
        const users = usersResponse.data.data.users;

        setStats({
          totalUsers: users.length,
          totalAdmins: users.filter(u => u.role === 'admin').length,
          totalEditors: users.filter(u => u.role === 'editor').length,
          totalViewers: users.filter(u => u.role === 'viewer').length,
          timestamp: new Date().toLocaleString()
        });
      } catch (error) {
        console.error('Failed to fetch admin stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <Loading message="Loading admin statistics..." />;
  }

  if (!stats) return null;

  const statCards = [
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: '👥',
      color: 'bg-blue-500',
      change: '+12% this month'
    },
    {
      label: 'Admins',
      value: stats.totalAdmins,
      icon: '👑',
      color: 'bg-purple-500',
      change: 'System Admins'
    },
    {
      label: 'Editors',
      value: stats.totalEditors,
      icon: '✏️',
      color: 'bg-green-500',
      change: 'Can upload videos'
    },
    {
      label: 'Viewers',
      value: stats.totalViewers,
      icon: '👁️',
      color: 'bg-yellow-500',
      change: 'View only access'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} rounded-full p-3 text-2xl`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-xs text-gray-500">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Admin Panel */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Controls</h3>
        
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">System Information</h4>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-blue-800">Last Updated:</dt>
                <dd className="text-blue-600">{stats.timestamp}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-blue-800">Total Registered Users:</dt>
                <dd className="text-blue-600">{stats.totalUsers}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-blue-800">System Admins:</dt>
                <dd className="text-blue-600">{stats.totalAdmins}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-2">Available Actions</h4>
            <ul className="space-y-2 text-sm text-green-800">
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Manage user roles and permissions
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                View all system users
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Promote users to admin or editor roles
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Restrict user access levels
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
