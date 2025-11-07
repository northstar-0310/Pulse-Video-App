import { useEffect, useRef, useState } from 'react';
import { videoAPI } from '../../services/api';
import api from '../../services/api';

export const VideoPlayer = ({ videoId }) => {
  const videoRef = useRef(null);
  const [error, setError] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // Fetch video as blob with authorization
        const response = await api.get(`/videos/${videoId}/stream`, {
          responseType: 'blob',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        // Create blob URL
        const blob = new Blob([response.data], { type: 'video/mp4' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setError(null);
      } catch (err) {
        console.error('Video fetch error:', err);
        setError('Failed to load video. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();

    // Cleanup blob URL on unmount
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoId]);

  if (loading) {
    return (
      <div className="w-full h-96 bg-gray-900 flex items-center justify-center rounded-lg">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading video...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-96 bg-gray-900 flex items-center justify-center rounded-lg">
        <div className="text-center text-white">
          <svg className="h-12 w-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-lg overflow-hidden bg-black">
      <video
        ref={videoRef}
        controls
        className="w-full h-auto"
        style={{ maxHeight: '70vh' }}
        src={videoUrl}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};
