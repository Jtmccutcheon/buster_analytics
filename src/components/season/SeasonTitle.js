export const SeasonTitle = ({ busters, year, years, onYearChange }) => (
  <div className="season">
    <div>{year} Season</div>
    <label className="season_year">
      Year
      <select
        aria-label="Season year"
        value={year}
        onChange={event => onYearChange(event.target.value)}
      >
        {years.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
    {busters.length < 1 && <div>Select a Buster</div>}
  </div>
);
