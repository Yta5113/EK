import "./StatusBadge.scss";

const STATUS_LABELS = {
  confirmed: "Confirmed",
  pending: "Pending",
  cancelled: "Cancelled",
};

const StatusBadge = ({ status = "confirmed", children, className = "" }) => {
  const classes = ["status-badge", `status-badge--${status}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>{children || STATUS_LABELS[status] || status}</span>
  );
};

export default StatusBadge;
