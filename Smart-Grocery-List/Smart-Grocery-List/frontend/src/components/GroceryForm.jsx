import { useState, useEffect } from "react";
import { CATEGORIES } from "../constants";

const emptyForm = { name: "", quantity: "", price: "", category: "" };

// Checks the form before sending it to the server (the server checks again).
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Item name is required.";
  else if (form.name.trim().length > 50) errors.name = "Item name must be 50 characters or less.";

  if (form.quantity === "") errors.quantity = "Quantity is required.";
  else if (Number.isNaN(Number(form.quantity)) || Number(form.quantity) <= 0)
    errors.quantity = "Quantity must be greater than zero.";

  if (form.price === "") errors.price = "Price is required.";
  else if (Number.isNaN(Number(form.price)) || Number(form.price) < 0)
    errors.price = "Price must be zero or more.";

  if (!form.category) errors.category = "Please choose a category.";
  return errors;
}

// One form used for both adding a new item and editing an existing one.
function GroceryForm({ editingItem, onSubmit, onCancel, saving, serverErrors }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // When the user clicks "Edit", fill the form with that item's details
  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        quantity: String(editingItem.quantity),
        price: String(editingItem.price),
        category: editingItem.category,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editingItem]);

  // Show errors that came back from the server (for example "item already exists")
  useEffect(() => {
    if (serverErrors && Object.keys(serverErrors).length > 0) setErrors(serverErrors);
  }, [serverErrors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined }); // clear the error of the field being edited
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    const saved = await onSubmit({
      name: form.name.trim(),
      quantity: Number(form.quantity),
      price: Number(form.price),
      category: form.category,
    });
    if (saved && !editingItem) setForm(emptyForm); // clear the form after adding
  };

  const isEditing = Boolean(editingItem);

  return (
    <form className="panel form-panel" onSubmit={handleSubmit} noValidate id="grocery-form">
      <h2>{isEditing ? "Edit item" : "Add a grocery item"}</h2>

      <div className="field">
        <label htmlFor="name">Item name</label>
        <input id="name" name="name" type="text" placeholder="e.g. Tomatoes" value={form.name} onChange={handleChange} maxLength={60} />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="quantity">Quantity</label>
          <input id="quantity" name="quantity" type="number" min="0" step="any" placeholder="e.g. 2" value={form.quantity} onChange={handleChange} />
          {errors.quantity && <p className="field-error">{errors.quantity}</p>}
        </div>
        <div className="field">
          <label htmlFor="price">Price per unit (₹)</label>
          <input id="price" name="price" type="number" min="0" step="any" placeholder="e.g. 40" value={form.price} onChange={handleChange} />
          {errors.price && <p className="field-error">{errors.price}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={form.category} onChange={handleChange}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
        {errors.category && <p className="field-error">{errors.category}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : isEditing ? "Save changes" : "Add item"}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default GroceryForm;
