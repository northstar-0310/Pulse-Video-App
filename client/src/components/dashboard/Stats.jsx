import { useEffect, useState } from 'react';
import { userAPI } from '../../services/api';
import { Loading } from '../common/Loading';

export const Stats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await userAPI.getStats();
        setStats(response.data.data.stats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <Loading message="Loading statistics..." />;
  }

  if (!stats) return null;

  const statCards = [
    {
      name: 'Total Videos',
      value: stats.totalVideos,
      icon: '📹',
      color: 'bg-blue-500'
    },
    {
      name: 'Processing',
      value: stats.processingVideos,
      icon: '⚙️',
      color: 'bg-yellow-500'
    },
    {
      name: 'Completed',
      value: stats.completedVideos,
      icon: '✅',
      color: 'bg-green-500'
    },
    {
      name: 'Failed',
      value: stats.failedVideos,
      icon: '❌',
      color: 'bg-red-500'
    },
    {
      name: 'Safe',
      value: stats.safeVideos,
      icon: '🛡️',
      color: 'bg-green-600'
    },
    {
      name: 'Flagged',
      value: stats.flaggedVideos,
      icon: '⚠️',
      color: 'bg-red-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {statCards.map((stat) => (
        <div key={stat.name} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
            <div className={`${stat.color} rounded-full p-3 text-2xl`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
