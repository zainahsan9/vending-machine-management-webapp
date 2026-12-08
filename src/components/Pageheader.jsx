import { Search, X } from "lucide-react";
import "./PageHeader.css";

function PageHeader({
  title,
  subtitle,
  search,
  setSearch,
  placeholder = "Search here...",
}) {
  return (
    <header className="page-header">
      <div className="page-header-inner">
        {/* Left: title + subtitle */}
        <div className="page-header-text">
          <h1 className="page-header-title">{title}</h1>
          {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
        </div>

        {/* Right: professional search bar */}
        <div className="page-header-search" role="search">
          <Search className="page-header-search-icon" size={18} strokeWidth={2.2} />
          <input
            type="text"
            className="page-header-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
          />
          {search && (
            <button
              type="button"
              className="page-header-search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={14} strokeWidth={2.6} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default PageHeader;