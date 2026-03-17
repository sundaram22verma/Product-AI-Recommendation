const SearchBar = ({ value, loading, onChange, onSubmit }) => (
    <div className="search-container">
      <input
        className="search-input"
        type="text"
        placeholder="Try: phone under $400"
        value={value}
        onChange={onChange}
        onKeyPress={(e) => e.key === "Enter" && !loading && onSubmit()}
      />
  
      <button
        className="search-button"
        disabled={loading || !value.trim()}
        onClick={onSubmit}
      >
        {loading ? "Analyzing..." : "Get Recommendations"}
      </button>
    </div>
  );
  
  export default SearchBar;
  