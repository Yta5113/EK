import AppButton from "../AppButton";
import "./EmptyState.scss";

const EmptyState = ({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}) => {
  const classes = ["empty-state", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      {eyebrow && <p className="empty-state__eyebrow">{eyebrow}</p>}
      {title && <h1 className="empty-state__title">{title}</h1>}
      {description && (
        <p className="empty-state__description">{description}</p>
      )}

      {actionLabel && onAction && (
        <AppButton
          variant="primary"
          className="empty-state__action"
          onClick={onAction}
        >
          {actionLabel}
        </AppButton>
      )}
    </div>
  );
};

export default EmptyState;
