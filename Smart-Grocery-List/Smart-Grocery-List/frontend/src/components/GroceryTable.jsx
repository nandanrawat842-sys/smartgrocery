import { categoryColor, formatMoney } from "../constants";

// Shows the grocery items in a table. On small screens each row becomes a card.
function GroceryTable({ items, totalInList, isSearching, onEdit, onDelete }) {
  if (totalInList === 0) {
    return (
      <div className="empty">
        <p className="empty-title">Your shopping list is empty</p>
        <p>Add your first item using the form to get started.</p>
      </div>
    );
  }

  if (items.length === 0 && isSearching) {
    return (
      <div className="empty">
        <p className="empty-title">No matching item found</p>
        <p>Try a different name or clear the search box.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Item name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Category</th>
            <th>Item total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td data-label="Item name" className="item-name">{item.name}</td>
              <td data-label="Quantity">{item.quantity}</td>
              <td data-label="Price">{formatMoney(item.price)}</td>
              <td data-label="Category">
                <span className="category" style={{ "--cat": categoryColor(item.category) }}>{item.category}</span>
              </td>
              <td data-label="Item total" className="item-total">{formatMoney(item.quantity * item.price)}</td>
              <td data-label="Actions">
                <div className="row-actions">
                  <button className="btn btn-small btn-edit" onClick={() => onEdit(item)}>Edit</button>
                  <button className="btn btn-small btn-delete" onClick={() => onDelete(item)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GroceryTable;
