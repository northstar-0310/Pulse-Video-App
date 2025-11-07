import { VIDEO_STATUS, SENSITIVITY_FLAG } from '../../utils/constants';

export const VideoFilters = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            id="search"
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            placeholder="Search by title or description..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        {/* Status Filter */}
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            id="status"
            value={filters.status || ''}
            onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">All Status</option>
            <option value={VIDEO_STATUS.UPLOADING}>Uploading</option>
            <option value={VIDEO_STATUS.PROCESSING}>Processing</option>
            <option value={VIDEO_STATUS.COMPLETED}>Completed</option>
            <option value={VIDEO_STATUS.FAILED}>Failed</option>
          </select>
        </div>

        {/* Sensitivity Filter */}
        <div>
          <label htmlFor="sensitivity" className="block text-sm font-medium text-gray-700 mb-1">
            Sensitivity
          </label>
          <select
            id="sensitivity"
            value={filters.sensitivityFlag || ''}
            onChange={(e) => onFilterChange({ ...filters, sensitivityFlag: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">All</option>
            <option value={SENSITIVITY_FLAG.SAFE}>Safe</option>
            <option value={SENSITIVITY_FLAG.FLAGGED}>Flagged</option>
            <option value={SENSITIVITY_FLAG.PENDING}>Pending</option>
          </select>
        </div>
      </div>

      {/* Clear Filters */}
      {(filters.search || filters.status || filters.sensitivityFlag) && (
        <div className="mt-4">
          <button
            onClick={() => onFilterChange({})}
            className="text-sm text-primary-600 hover:text-primary-800 font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
