import "./SectionHeader.scss";

const SectionHeader = ({ eyebrow, title, description, className = "" }) => {
  const classes = ["section-header", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      {eyebrow && <p className="section-header__eyebrow">{eyebrow}</p>}
      {title && <h1 className="section-header__title">{title}</h1>}
      {description && (
        <p className="section-header__description">{description}</p>
      )}
    </div>
  );
};

export default SectionHeader;
