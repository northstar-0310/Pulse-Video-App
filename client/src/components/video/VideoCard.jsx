import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { videoAPI } from '../../services/api';
import { StatusBadge } from '../common/StatusBadge';
import { ProgressBar } from '../common/ProgressBar';
import { formatFileSize, formatDate } from '../../utils/helpers';
import { useSocket } from '../../hooks/useSocket';
import { VIDEO_STATUS } from '../../utils/constants';

export const VideoCard = ({ video, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { processingUpdates } = useSocket();

  const processingUpdate = processingUpdates[video._id];
  const isProcessing = video.status === VIDEO_STATUS.PROCESSING;
  const progress = processingUpdate?.progress || video.processingProgress;

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    
    setDeleting(true);
    try {
      await videoAPI.delete(video._id);
      if (onDelete) onDelete(video._id);
    } catch (error) {
      alert('Failed to delete video');
    } finally {
      setDeleting(false);
    }
  };

  const handlePlay = () => {
    if (video.status === VIDEO_STATUS.COMPLETED) {
      navigate(`/video/${video._id}`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Video Thumbnail/Placeholder */}
      <div 
        className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-600 cursor-pointer"
        onClick={handlePlay}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {video.status === VIDEO_STATUS.COMPLETED ? (
            <svg className="h-16 w-16 text-white opacity-75 hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          ) : (
            <div className="text-white text-center">
              <svg className="h-12 w-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
              </svg>
              <p className="text-sm opacity-75">{video.status}</p>
            </div>
          )}
        </div>
        
        {/* Status Badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          <StatusBadge type="status" value={video.status} />
          {video.status === VIDEO_STATUS.COMPLETED && (
            <StatusBadge type="sensitivity" value={video.sensitivityFlag} />
          )}
        </div>

        {/* Menu Button */}
        <div className="absolute top-2 right-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-75"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="block w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-2 truncate">
          {video.title}
        </h3>
        
        {video.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {video.description}
          </p>
        )}

        {/* Processing Progress */}
        {isProcessing && (
          <div className="mb-3">
            <ProgressBar 
              progress={progress} 
              status={processingUpdate?.status || 'Processing...'} 
            />
          </div>
        )}

        {/* Video Metadata */}
        <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatDate(video.uploadDate)}
          </span>
          <span className="flex items-center">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            {formatFileSize(video.fileSize)}
          </span>
          {video.duration > 0 && (
            <span className="flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {Math.floor(video.duration / 60)}:{String(Math.floor(video.duration % 60)).padStart(2, '0')}
            </span>
          )}
        </div>

        {/* Action Button */}
        {video.status === VIDEO_STATUS.COMPLETED && (
          <button
            onClick={handlePlay}
            className="w-full py-2 px-4 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
          >
            Watch Video
          </button>
        )}
      </div>
    </div>
  );
};
