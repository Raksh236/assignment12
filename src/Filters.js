import React from "react";

class Filters extends React.Component {
  constructor(props) {
    super(props);
    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    const value = e.target.value;
    const name = e.target.name;

    this.props.onFilter({
      [name]: value,
    });
  }

  render() {
    return (
      <form className="mb-3">
        <div className="mb-3">
          <label htmlFor="filterText" className="form-label">
            Search Products
          </label>
          <input
            type="text"
            className="form-control"
            id="filterText"
            name="filterText"
            placeholder="Type to filter by name..."
            value={this.props.filterText}
            onChange={this.handleChange}
          />
        </div>
      </form>
    );
  }
}

export default Filters;
