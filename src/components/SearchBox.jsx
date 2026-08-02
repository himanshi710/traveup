function SearchBox() {
  function handleSearch(event) {
    event.preventDefault();

    alert("Thank you! Our travel expert will help you find the best package.");
  }

  return (
    <section className="search-section">
      <div className="container">
        <form className="search-box" onSubmit={handleSearch}>
          <div className="search-field">
            <label>Destination</label>

            <select>
              <option>Choose destination</option>
              <option>Nepal</option>
              <option>Bhutan</option>
              <option>Bali</option>
              <option>Dubai</option>
              <option>Kashmir</option>
            </select>
          </div>

          <div className="search-field">
            <label>Travel Date</label>

            <input type="date" />
          </div>

          <div className="search-field">
            <label>Travelers</label>

            <select>
              <option>2 Travelers</option>
              <option>1 Traveler</option>
              <option>3 Travelers</option>
              <option>4 Travelers</option>
              <option>5+ Travelers</option>
            </select>
          </div>

          <button type="submit" className="search-button">
            Search Packages
          </button>
        </form>
      </div>
    </section>
  );
}

export default SearchBox;