export const ToDoFilter = ({activeFilter, onFilerChange }) => {
  const filters = ["all", "active", "completed"];

  return (
    <div className="filter-container">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilerChange(filter)}
          className={activeFilter === filter ? "filter-btn active" : "filter-btn"}
        >
          {filter.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
