import "./AppCard.scss";

const AppCard = ({ children, className = "", variant = "default", ...rest }) => {
  const variantClass = variant !== "default" ? `app-card--${variant}` : "";
  const classes = ["app-card", variantClass, className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
};

export default AppCard;
