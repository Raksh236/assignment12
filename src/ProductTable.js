import React from "react";
import ProductRow from "./ProductRow";

class ProductTable extends React.Component {
  constructor(props) {
    super(props);
    this.handleDestroy = this.handleDestroy.bind(this);
  }

  handleDestroy(id) {
    this.props.onDestroy(id);
  }

  render() {
    const rows = [];

    Object.keys(this.props.products).forEach((id) => {
      const product = this.props.products[id];

      if (
        this.props.filterText &&
        product.name
          .toLowerCase()
          .indexOf(this.props.filterText.toLowerCase()) === -1
      ) {
        return;
      }

      rows.push(
        <ProductRow
          product={product}
          key={product.id}
          onDestroy={this.handleDestroy}
        />
      );
    });

    return (
      <table className="table table-striped product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    );
  }
}

export default ProductTable;
