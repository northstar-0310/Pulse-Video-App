import { useState } from 'react';
import { VideoUpload } from '../video/VideoUpload';
import { VideoList } from '../video/Videolist';
import { VideoFilters } from '../video/VideoFilters';
import { Stats } from './Stats';
import { ProcessingQueue } from './ProcessingQueue';
import { useVideos } from '../../hooks/useVideos';

export const Dashboard = () => {
  const [filters, setFilters] = useState({});
  const [showUpload, setShowUpload] = useState(false);
  const { videos, loading, error, refetch } = useVideos(filters);

  const handleUploadComplete = () => {
    setShowUpload(false);
    refetch();
  };

  const handleDelete = () => {
    refetch();
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <Stats />

      {/* Processing Queue */}
      <ProcessingQueue />

      {/* Upload Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Videos</h2>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {showUpload ? 'Hide Upload' : 'Upload Video'}
        </button>
      </div>

      {/* Upload Form */}
      {showUpload && (
        <VideoUpload onUploadComplete={handleUploadComplete} />
      )}

      {/* Filters */}
      <VideoFilters filters={filters} onFilterChange={setFilters} />

      {/* Video List */}
      <VideoList
        videos={videos}
        loading={loading}
        error={error}
        onRefetch={refetch}
        onDelete={handleDelete}
      />
    </div>
  );
};
