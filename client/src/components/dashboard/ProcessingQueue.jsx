import { useEffect, useState } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { ProgressBar } from '../common/ProgressBar';
import { StatusBadge } from '../common/StatusBadge';
import { formatDate } from '../../utils/helpers';

export const ProcessingQueue = () => {
  const { processingUpdates } = useSocket();
  const [processingVideos, setProcessingVideos] = useState([]);

  useEffect(() => {
    // Convert processingUpdates object to array
    const videos = Object.entries(processingUpdates).map(([videoId, update]) => ({
      videoId,
      ...update
    }));
    setProcessingVideos(videos);
  }, [processingUpdates]);

  if (processingVideos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Processing Queue</h3>
        <div className="text-center py-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="mt-2 text-sm text-gray-500">No videos currently processing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Processing Queue</h3>
        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
          {processingVideos.length} active
        </span>
      </div>

      <div className="space-y-4">
        {processingVideos.map((video) => (
          <div key={video.videoId} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">
                  Video Processing
                </h4>
                <p className="text-sm text-gray-500">ID: {video.videoId.slice(-8)}</p>
              </div>
              {video.progress === 100 ? (
                <StatusBadge type="status" value="completed" />
              ) : video.progress === 0 && video.status === 'Failed' ? (
                <StatusBadge type="status" value="failed" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                  <span className="text-xs text-gray-500">Processing</span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <ProgressBar 
              progress={video.progress || 0} 
              status={video.status || 'Processing...'} 
            />

            {/* Status Messages */}
            <div className="mt-3 space-y-1">
              {video.progress >= 25 && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Metadata extracted</span>
                </div>
              )}
              {video.progress >= 50 && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Content analyzed</span>
                </div>
              )}
              {video.progress >= 75 && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Video optimized</span>
                </div>
              )}
              {video.progress === 100 && (
                <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Processing complete!</span>
                </div>
              )}
            </div>

            {/* Sensitivity Flag (if available) */}
            {video.video?.sensitivityFlag && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Sensitivity Analysis:</span>
                  <StatusBadge type="sensitivity" value={video.video.sensitivityFlag} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Real-time Indicator */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Real-time updates via WebSocket</span>
        </div>
      </div>
    </div>
  );
};
