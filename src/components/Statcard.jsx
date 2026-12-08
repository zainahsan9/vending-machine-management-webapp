import "./Statcard.css";

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "purple",
  trend,
}) => {
  const isPositive = trend >= 0;

  // cursor-follow highlight
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      className={`stat-card stat-${color}`}
      onMouseMove={handleMouseMove}
    >
      {/* single traveling line around the card */}
      <span className="stat-card__orbit" aria-hidden="true" />

      <div className="stat-card__inner">
        {/* TOP: icon lifts above card + trend pill */}
        <div className="stat-card__top">
          <div className="stat-card__icon">
            {Icon && <Icon size={22} strokeWidth={2.2} />}
          </div>

          {trend !== undefined && trend !== null && (
            <div
              className={`stat-card__trend ${
                isPositive ? "is-positive" : "is-negative"
              }`}
            >
              <span className="stat-card__trend-dot" />
              <span className="stat-card__trend-value">
                {Math.abs(trend)}%
              </span>
            </div>
          )}
        </div>

        {/* MIDDLE: value */}
        <div className="stat-card__value">{value}</div>

        {/* BOTTOM: title + subtitle */}
        <div className="stat-card__footer">
          <span className="stat-card__title">{title}</span>
          {subtitle && (
            <span className="stat-card__subtitle">{subtitle}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;