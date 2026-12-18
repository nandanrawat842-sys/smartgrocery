# Viva and Demonstration Guide – Smart Grocery Shopping List

## Part 1 – Key Concepts in Simple Words

**What is the MERN stack?**
A set of four JavaScript technologies used together to build a web application: **M**ongoDB (database), **E**xpress.js (backend framework), **R**eact.js (frontend), **N**ode.js (runs JavaScript on the server). One language, JavaScript, is used everywhere.

**What is MongoDB?**
A NoSQL database that stores data as flexible JSON-like documents (not tables and rows). Documents are grouped in collections. Our items are stored in the `groceries` collection.

**What is Express.js?**
A small framework for Node.js that makes it easy to create web servers and APIs: it handles URLs (routes), requests, responses and middleware.

**What is React.js?**
A JavaScript library for building user interfaces from reusable pieces called components. When the data (state) changes, React updates only the part of the page that changed.

**What is Node.js?**
A runtime that lets JavaScript run outside the browser, on a computer or server. Our backend runs on it.

**What is Mongoose?**
A library that connects Node.js to MongoDB. It lets us define a schema (structure and rules) and gives simple functions like `create`, `find`, `findByIdAndUpdate`, `findByIdAndDelete`.

**What is CRUD?**
The four basic data operations: **C**reate (add), **R**ead (view), **U**pdate (edit), **D**elete (remove).

**What are REST APIs?**
A way for the frontend and backend to talk using URLs and HTTP methods. The backend sends back data, usually JSON. Example: `GET /api/groceries` returns all items.

**What is the purpose of GET, POST, PUT and DELETE?**
- **GET** – read data
- **POST** – create new data
- **PUT** – update existing data
- **DELETE** – remove data

**How does React communicate with the backend?**
React calls `fetch()` with the API URL (in `services/groceryApi.js`), for example `fetch("http://localhost:5000/api/groceries")`. The backend replies with JSON, and React stores it in state and shows it. CORS in the backend allows the React address to make these calls.

**How is data stored in MongoDB?**
When the user clicks *Add item*, React sends the data to `POST /api/groceries`. The controller validates it, and Mongoose saves it as a document like:
```json
{ "_id": "64b6...", "name": "Tomatoes", "quantity": 2, "price": 40, "category": "Fruits & Vegetables" }
```
MongoDB creates a unique `_id` automatically.

**How is the total shopping amount calculated?**
For each item: `item total = quantity × price`. The grand total is the sum of all item totals. It is calculated in `App.jsx` from the list in state, so it changes automatically after every add, edit or delete. We round to 2 decimal places.

**Explain the project folder structure.**
- `backend/models` – Mongoose schema (data structure)
- `backend/routes` – maps URLs and methods to controller functions
- `backend/controllers` – the real logic (validation, database operations)
- `backend/middleware` – error handling
- `backend/config` – database connection
- `backend/server.js` – starts the server
- `frontend/src/components` – React components (form, table, search, etc.)
- `frontend/src/services` – API calls
- `frontend/src/App.jsx` – main component holding the state

---

## Part 2 – 20 Viva Questions and Short Answers

1. **Why did you choose the MERN stack?**
   It uses only JavaScript for frontend, backend and database queries, it is popular, free and easy to learn.

2. **What is the difference between SQL and MongoDB?**
   SQL stores data in tables with fixed columns. MongoDB stores flexible JSON-like documents in collections.

3. **What is a schema?**
   A blueprint that defines the fields of a document, their types and rules. Ours has name, quantity, price and category.

4. **What validation rules do you use?**
   Name and category are required; quantity must be greater than zero; price must be zero or more. They are checked in React (for quick feedback) and again in the backend (for safety), plus in the Mongoose schema.

5. **Why validate on both frontend and backend?**
   The frontend gives instant help to the user. The backend is the real protection because someone can send requests without using our page.

6. **What is `useState`?**
   A React hook that stores data in a component. When the value changes, the screen updates. We use it for the item list, search text, form values, etc.

7. **What is `useEffect`?**
   A React hook that runs code at certain times. We use it to load items from the backend when the page opens.

8. **What are props?**
   Values passed from a parent component to a child component, like `items` passed from `App` to `GroceryTable`.

9. **How does search work?**
   The search text is stored in state. On every key press we filter the list with `item.name.toLowerCase().includes(text)`. Matching results show immediately.

10. **What is CORS and why is it needed?**
    A browser security rule that blocks a page from calling a server on a different address. The `cors` package in Express allows our React address (`localhost:5173`) to call the API on `localhost:5000`.

11. **What is a `.env` file?**
    A file for settings such as the database address and port, kept out of the code and out of GitHub for security.

12. **What is middleware in Express?**
    A function that runs between the request and the response. Examples: `express.json()` reads JSON bodies, `cors()` handles CORS, and our error handler turns errors into friendly messages.

13. **What do the HTTP status codes mean?**
    200 OK, 201 Created, 400 Bad request (invalid data), 404 Not found, 409 Conflict (duplicate), 500 Server error, 503 Service unavailable (database down).

14. **How do you handle a duplicate item?**
    Before saving, the controller searches for an item with the same name (ignoring capital/small letters). If found, it returns status 409 and the user sees "already in your list".

15. **How do you handle an invalid MongoDB ID?**
    We check `mongoose.isValidObjectId(id)`. If it is not valid, we return 400 "Invalid item ID". If the ID is valid but not in the database, we return 404.

16. **What happens if MongoDB is not running?**
    At start-up the backend prints a clear message and stops. If MongoDB stops while running, the API answers 503, and React shows an error with a *Try again* button.

17. **Why does data stay after refreshing the browser?**
    Because it is saved in MongoDB, not in React state or in the browser. On refresh, React loads it again with `GET /api/groceries`.

18. **What does `findByIdAndUpdate(id, data, { new: true })` do?**
    It finds the item by ID, updates it, and returns the updated item (without `new: true` it would return the old one).

19. **Why do we confirm before deleting?**
    Deleting is permanent, so a popup prevents accidental deletion.

20. **How would you improve this project?**
    Add user login (each user has their own list), a "bought" checkbox, categories filter, pagination, and export to PDF.

---

## Part 3 – Step-by-Step Demonstration Guide

**Before the examiner arrives (5 minutes)**
1. Start MongoDB (check the service is running).
2. Terminal 1: `cd backend` → `npm run dev` → confirm `MongoDB connected` and `Server running`.
3. Terminal 2: `cd frontend` → `npm run dev`.
4. Open http://localhost:5173. Keep MongoDB Compass open on `smart_grocery_db → groceries`.
5. Delete any old test items so the list starts empty.

**During the demonstration (about 8–10 minutes)**
1. **Introduce (30 sec).** "This is a Smart Grocery Shopping List built with MongoDB, Express, React and Node. It lets users manage grocery items and see the total amount."
2. **Show the dashboard.** Point to the navigation bar, the *Total items* card (0) and the *Total shopping amount* card (₹0.00). Show the empty-list message.
3. **Validation.** Click *Add item* with an empty form → error messages appear. Enter quantity `0` or a negative price → error messages.
4. **Add items (Create).** Add: Tomatoes – 2 – 40 – Fruits & Vegetables; Milk – 3 – 30 – Dairy & Eggs; Bread – 1 – 45 – Bakery. After each, point out the green success message and the updated count and total. Expected total: 80 + 90 + 45 = **₹215.00**.
5. **Show the database.** Switch to Compass, refresh, and show the three documents. Say "Data is stored in MongoDB, not hard-coded."
6. **Duplicate check.** Try adding "milk" again → "already in your list" error.
7. **Refresh the browser (Read).** Press F5 – the items are still there. "They are loaded from MongoDB using `GET /api/groceries`."
8. **Search.** Type `to` → only Tomatoes shows. Type `xyz` → "No matching item found". Clear the box.
9. **Edit (Update).** Click *Edit* on Milk, change the price to 35, click *Save changes*. The row and the total update immediately (new total ₹230.00). Show the change in Compass.
10. **Delete.** Click *Delete* on Bread → confirmation popup → first click *Keep item* (nothing happens), then *Delete item*. The item and its amount disappear; total becomes ₹185.00.
11. **Responsive design.** Press F12 → device toolbar → choose a phone size. Show that the table changes into cards.
12. **Show the code (2–3 minutes).** Open these in order and explain briefly:
    - `models/Grocery.js` – the schema and rules
    - `routes/groceryRoutes.js` – 4 endpoints
    - `controllers/groceryController.js` – validation and database operations
    - `services/groceryApi.js` – how React calls the backend
    - `App.jsx` – state, total calculation (`reduce`) and search (`filter`)
13. **Show the API tests (optional).** In the backend terminal run `npm run test:api` – 10 PASS lines.
14. **Error handling (optional).** Stop the backend with `Ctrl + C`, reload or add an item → the page shows *"Cannot connect to the server..."*. Start it again and click *Try again*.
15. **Conclude (30 sec).** "All CRUD operations work, data is permanent, input is validated, and the total updates automatically."

**Tips for the viva**
- Know the flow by heart: **Browser → React → fetch → Express route → controller → Mongoose → MongoDB → back as JSON → React state → screen.**
- If you do not know an answer, explain the part you do know calmly; examiners value honest understanding.
- Keep a backup: screenshots in case MongoDB or the network fails during the demo.
