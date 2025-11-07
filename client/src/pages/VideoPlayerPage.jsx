import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { VideoPlayer } from '../components/video/VideoPlayer';
import { StatusBadge } from '../components/common/StatusBadge';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { videoAPI } from '../services/api';
import { formatDate, formatFileSize } from '../utils/helpers';

export const VideoPlayerPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await videoAPI.getById(id);
        setVideo(response.data.data.video);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load video');
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <Loading message="Loading video..." />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <ErrorMessage message={error} />
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 text-primary-600 hover:text-primary-800 font-medium"
        >
          ← Back to Dashboard
        </button>
      </Layout>
    );
  }

  if (!video) return null;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-4 text-primary-600 hover:text-primary-800 font-medium flex items-center gap-2"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>

        {/* Video Player */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <VideoPlayer videoId={video._id} />

          {/* Video Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h1>
                <div className="flex gap-2 mb-3">
                  <StatusBadge type="status" value={video.status} />
                  <StatusBadge type="sensitivity" value={video.sensitivityFlag} />
                </div>
              </div>
            </div>

            {video.description && (
              <p className="text-gray-700 mb-4">{video.description}</p>
            )}

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-500">Uploaded</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(video.uploadDate)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">File Size</p>
                <p className="text-sm font-medium text-gray-900">{formatFileSize(video.fileSize)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Duration</p>
                <p className="text-sm font-medium text-gray-900">
                  {Math.floor(video.duration / 60)}:{String(Math.floor(video.duration % 60)).padStart(2, '0')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Resolution</p>
                <p className="text-sm font-medium text-gray-900">
                  {video.resolution?.width}x{video.resolution?.height}
                </p>
              </div>
            </div>

            {/* Sensitivity Score */}
            {video.sensitivityScore > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Sensitivity Score</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        video.sensitivityScore > 70 ? 'bg-red-600' :
                        video.sensitivityScore > 40 ? 'bg-yellow-600' : 'bg-green-600'
                      }`}
                      style={{ width: `${video.sensitivityScore}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{video.sensitivityScore}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
