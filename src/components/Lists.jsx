import "./Lists.css";

const MultiColumnList = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = "No records found.",
  rowKey = "id",
  hoverZoom = false,
  onRowClick,

  // Row selection
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
}) => {
  const isEmpty = !loading && data.length === 0;

  const selectedSet = new Set(selectedKeys);

  const allVisibleKeys = data.map((item, i) => item[rowKey] ?? i);

  const allSelected =
    selectable &&
    allVisibleKeys.length > 0 &&
    allVisibleKeys.every((key) => selectedSet.has(key));

  const someSelected =
    selectable &&
    allVisibleKeys.some((key) => selectedSet.has(key));

  const toggleRow = (key) => {
    if (!onSelectionChange) return;

    const next = new Set(selectedSet);

    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
    }

    onSelectionChange(Array.from(next));
  };

  const toggleAll = () => {
    if (!onSelectionChange) return;

    const next = new Set(selectedSet);

    if (allSelected) {
      allVisibleKeys.forEach((key) => next.delete(key));
    } else {
      allVisibleKeys.forEach((key) => next.add(key));
    }

    onSelectionChange(Array.from(next));
  };

  return (
    <div className="multi-list-container">
      <div
        className={`multi-list-card ${
          hoverZoom ? "multi-list-card--hover-zoom" : ""
        } ${selectable ? "multi-list-card--selectable" : ""}`}
      >
        <div className="multi-list-table-wrapper">
          <table className="multi-list-table">
            <thead>
              <tr>
                {selectable && (
                  <th className="multi-list-checkbox-col">
                    <input
                      type="checkbox"
                      className="ml-checkbox"
                      checked={allSelected}
                      ref={(el) => {
                        if (el) {
                          el.indeterminate = someSelected && !allSelected;
                        }
                      }}
                      onChange={toggleAll}
                      aria-label="Select all rows"
                    />
                  </th>
                )}

                {columns.map((column, index) => (
                  <th
                    key={column.key || index}
                    style={column.width ? { width: column.width } : undefined}
                    className={
                      column.align ? `align-${column.align}` : undefined
                    }
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={`skeleton-${i}`} className="multi-list-skeleton-row">
                    {selectable && (
                      <td className="multi-list-checkbox-col">
                        <span
                          className="skeleton-bar"
                          style={{ maxWidth: 16 }}
                        />
                      </td>
                    )}

                    {columns.map((_, j) => (
                      <td key={j}>
                        <span className="skeleton-bar" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : data.length > 0 ? (
                data.map((item, rowIndex) => {
                  const key = item[rowKey] ?? rowIndex;
                  const isChecked = selectedSet.has(key);

                  return (
                    <tr
                      key={key}
                      className={isChecked ? "row-checked" : ""}
                      onClick={() => onRowClick?.(item)}
                      style={{
                        cursor: onRowClick ? "pointer" : "default",
                      }}
                    >
                      {selectable && (
                        <td
                          className="multi-list-checkbox-col"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            className="ml-checkbox"
                            checked={isChecked}
                            onChange={() => toggleRow(key)}
                            aria-label={`Select row ${key}`}
                          />
                        </td>
                      )}

                      {columns.map((column, colIndex) => (
                        <td
                          key={column.key || colIndex}
                          className={
                            column.align ? `align-${column.align}` : undefined
                          }
                        >
                          {column.render
                            ? column.render(item, rowIndex)
                            : item[column.key] ?? (
                                <span className="multi-list-muted">—</span>
                              )}
                        </td>
                      ))}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="multi-list-empty"
                  >
                    <div className="empty-state">
                      <p className="empty-state-title">{emptyMessage}</p>
                      <p className="empty-state-sub">
                        Try adjusting filters or add a new record.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!isEmpty && (
          <div className="multi-list-footer">
            {selectable && selectedKeys.length > 0 && (
              <span className="multi-list-selection-info">
                {selectedKeys.length} selected
              </span>
            )}

            <span>
              Showing <strong>{data.length}</strong>{" "}
              {data.length === 1 ? "record" : "records"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiColumnList;