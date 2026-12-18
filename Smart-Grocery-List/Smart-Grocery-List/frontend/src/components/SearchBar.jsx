// Search box. The list is filtered on every key press.
function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search" className="visually-hidden">Search items by name</label>
      <input
        id="search"
        type="search"
        placeholder="Search items by name"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
