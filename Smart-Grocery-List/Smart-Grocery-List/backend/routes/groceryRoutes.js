// Routes connect each URL + HTTP method to a controller function.
const express = require("express");
const {
  createGrocery,
  getGroceries,
  updateGrocery,
  deleteGrocery,
} = require("../controllers/groceryController");

const router = express.Router();

router.post("/", createGrocery);       // POST   /api/groceries
router.get("/", getGroceries);         // GET    /api/groceries
router.put("/:id", updateGrocery);     // PUT    /api/groceries/:id
router.delete("/:id", deleteGrocery);  // DELETE /api/groceries/:id

module.exports = router;
