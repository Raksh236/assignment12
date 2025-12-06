import React from "react";

class ProductRow extends React.Component {
  constructor(props) {
    super(props);
    this.destroy = this.destroy.bind(this);
  }

  destroy() {
    this.props.onDestroy(this.props.product.id);
  }

  render() {
    const { product } = this.props;
    return (
      <tr>
        <td>{product.name}</td>
        <td>{product.category}</td>
        <td>{product.price}</td>
        <td className="text-end">
          <button
            className="btn btn-sm btn-danger"
            type="button"
            onClick={this.destroy}
          >
            Delete
          </button>
        </td>
      </tr>
    );
  }
}

export default ProductRow;
