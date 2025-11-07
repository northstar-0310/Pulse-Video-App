import { getStatusColor, getSensitivityColor } from '../../utils/helpers';

export const StatusBadge = ({ type, value }) => {
  const colorClass = type === 'status' 
    ? getStatusColor(value) 
    : getSensitivityColor(value);

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClass}`}>
      {value.charAt(0).toUpperCase() + value.slice(1)}
    </span>
  );
};
