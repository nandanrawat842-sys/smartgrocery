// Controllers contain the logic for each API request (the CRUD operations).
const mongoose = require("mongoose");
const Grocery = require("../models/Grocery");

// ---------- Helper functions ----------

// Checks the data sent by the user. Returns the clean data and a list of errors.
const validateGrocery = (body) => {
  const errors = {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";

  // Empty strings must not become 0, so check them before converting to numbers
  const quantity = body.quantity === "" || body.quantity === null ? NaN : Number(body.quantity);
  const price = body.price === "" || body.price === null ? NaN : Number(body.price);

  if (!name) errors.name = "Item name is required.";
  else if (name.length > 50) errors.name = "Item name must be 50 characters or less.";

  if (Number.isNaN(quantity)) errors.quantity = "Quantity must be a number.";
  else if (quantity <= 0) errors.quantity = "Quantity must be greater than zero.";

  if (Number.isNaN(price)) errors.price = "Price must be a number.";
  else if (price < 0) errors.price = "Price cannot be negative.";

  if (!category) errors.category = "Please choose a category.";

  return { data: { name, quantity, price, category }, errors };
};

// Escapes special characters so a name can be safely used in a search pattern
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Finds another item that has the same name (ignoring upper/lower case)
const findDuplicate = (name, ignoreId = null) => {
  const filter = { name: new RegExp(`^${escapeRegex(name)}$`, "i") };
  if (ignoreId) filter._id = { $ne: ignoreId };
  return Grocery.findOne(filter);
};

// Sends a 400 response when the :id in the URL is not a valid MongoDB ID
const idIsInvalid = (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ success: false, message: "Invalid item ID." });
    return true;
  }
  return false;
};

// ---------- CRUD operations ----------

// POST /api/groceries  ->  Create a new item
const createGrocery = async (req, res, next) => {
  try {
    const { data, errors } = validateGrocery(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Please correct the highlighted fields.", errors });
    }

    if (await findDuplicate(data.name)) {
      return res.status(409).json({
        success: false,
        message: `"${data.name}" is already in your list. Edit that item instead.`,
        errors: { name: "This item already exists." },
      });
    }

    const grocery = await Grocery.create(data);
    res.status(201).json({ success: true, message: "Item added successfully.", data: grocery });
  } catch (error) {
    next(error);
  }
};

// GET /api/groceries  ->  Read all items (newest first)
const getGroceries = async (req, res, next) => {
  try {
    const groceries = await Grocery.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: groceries.length, data: groceries });
  } catch (error) {
    next(error);
  }
};

// PUT /api/groceries/:id  ->  Update one item
const updateGrocery = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (idIsInvalid(id, res)) return;

    const { data, errors } = validateGrocery(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Please correct the highlighted fields.", errors });
    }

    if (await findDuplicate(data.name, id)) {
      return res.status(409).json({
        success: false,
        message: `Another item named "${data.name}" already exists.`,
        errors: { name: "This item already exists." },
      });
    }

    // { new: true } returns the updated item instead of the old one
    const grocery = await Grocery.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!grocery) {
      return res.status(404).json({ success: false, message: "Item not found. It may have been deleted." });
    }

    res.status(200).json({ success: true, message: "Item updated successfully.", data: grocery });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/groceries/:id  ->  Delete one item
const deleteGrocery = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (idIsInvalid(id, res)) return;

    const grocery = await Grocery.findByIdAndDelete(id);
    if (!grocery) {
      return res.status(404).json({ success: false, message: "Item not found. It may have been deleted already." });
    }

    res.status(200).json({ success: true, message: "Item deleted successfully.", data: grocery });
  } catch (error) {
    next(error);
  }
};

module.exports = { createGrocery, getGroceries, updateGrocery, deleteGrocery };
