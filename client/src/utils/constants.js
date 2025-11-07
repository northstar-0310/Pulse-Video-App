export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const VIDEO_STATUS = {
  UPLOADING: 'uploading',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const SENSITIVITY_FLAG = {
  SAFE: 'safe',
  FLAGGED: 'flagged',
  PENDING: 'pending'
};

export const USER_ROLES = {
  VIEWER: 'viewer',
  EDITOR: 'editor',
  ADMIN: 'admin'
};

export const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/quicktime',
  'video/x-msvideo',
  'video/x-matroska',
  'video/webm'
];

export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
