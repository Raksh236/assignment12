import React from "react";

const RESET_VALUES = { id: "", category: "", price: "", name: "" };

class ProductForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      product: Object.assign({}, RESET_VALUES),
      errors: {},
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSave = this.handleSave.bind(this);
  }

  handleChange(e) {
    const target = e.target;
    const value = target.value;
    const name = target.name;

    this.setState((prevState) => {
      const product = { ...prevState.product, [name]: value };
      return { product };
    });
  }

  handleSave(e) {
    e.preventDefault();

    this.props.onSave(this.state.product);
    this.setState({
      product: Object.assign({}, RESET_VALUES),
      errors: {},
    });
  }

  render() {
    const { name, category, price } = this.state.product;

    return (
      <form>
        <h3 className="mb-3">Add New Product</h3>
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={name}
              onChange={this.handleChange}
              placeholder="Product name"
            />
          </div>
          <div className="col-md-3">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <input
              type="text"
              className="form-control"
              id="category"
              name="category"
              value={category}
              onChange={this.handleChange}
              placeholder="Category"
            />
          </div>
          <div className="col-md-3">
            <label htmlFor="price" className="form-label">
              Price
            </label>
            <input
              type="text"
              className="form-control"
              id="price"
              name="price"
              value={price}
              onChange={this.handleChange}
              placeholder="$0.00"
            />
          </div>
          <div className="col-md-2 d-grid">
            <button
              type="submit"
              className="btn btn-primary mt-3 mt-md-0"
              onClick={this.handleSave}
            >
              Save
            </button>
          </div>
        </div>
      </form>
    );
  }
}

export default ProductForm;
