import './StatusDot.less';

const StatusDot = ({ isActive, size = 'md' }) => {
  return (
    <div
      className={`status-dot-container status-dot--${size}`}
      aria-hidden='true'
    >
      <div className={`status-dot ${isActive ? 'active' : 'inactive'}`}></div>
    </div>
  );
};

export default StatusDot;
