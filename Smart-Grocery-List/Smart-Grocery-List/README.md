# Smart Grocery Shopping List

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application to manage a grocery shopping list: add, view, edit, delete and search items, and see the total shopping amount automatically.

---

## 1. Project Introduction

Planning a shopping trip with paper notes is easy to lose and hard to total. **Smart Grocery Shopping List** keeps every item in one place, saves it in a MongoDB database, and shows how much the whole trip will cost.

## 2. Project Objectives

- Build a complete working application using the MERN stack.
- Practise all four CRUD operations (Create, Read, Update, Delete).
- Connect a React frontend to an Express backend through REST APIs.
- Store data permanently in MongoDB using Mongoose.
- Validate user input and show clear, simple error messages.

## 3. Main Features

| Feature | What it does |
|---|---|
| Add item | Saves name, quantity, price and category. Empty or invalid values are rejected. Duplicate names are rejected. |
| View items | Shows all items in a table (item name, quantity, price, category, item total, actions). Shows a message when the list is empty. |
| Edit item | The Edit button loads the item into the form. Saved changes appear immediately. |
| Delete item | The Delete button asks for confirmation, then removes the item from MongoDB. |
| Total amount | Item total = quantity × price. Grand total is shown on the dashboard and updates after every add, edit or delete. |
| Search | Filters items by name while you type. Shows a message if nothing matches. |
| Notifications | Green message for success, red message for errors. |
| Responsive | Works on phones (table becomes cards), tablets and desktops. |

## 4. Technologies Used

- **MongoDB** – database
- **Mongoose** – models and database operations
- **Express.js** – REST API framework
- **Node.js** – runs the backend JavaScript
- **React.js (Vite)** – user interface
- **CSS** – styling (no extra UI library)
- Libraries used in the backend: `express`, `mongoose`, `cors`, `dotenv`, `nodemon` (development only)

## 5. Project Folder Structure

```
Smart-Grocery-List/
├── backend/
│   ├── config/
│   │   └── db.js                    # Connects to MongoDB
│   ├── controllers/
│   │   └── groceryController.js     # Logic for create / read / update / delete + validation
│   ├── middleware/
│   │   └── errorMiddleware.js       # 404 handler and error handler
│   ├── models/
│   │   └── Grocery.js               # Mongoose schema (name, quantity, price, category)
│   ├── routes/
│   │   └── groceryRoutes.js         # URL + method -> controller function
│   ├── .env                         # Settings (port, database address, allowed frontend)
│   ├── .env.example                 # Copy of .env without secrets
│   ├── package.json
│   ├── server.js                    # Starts the server
│   └── test-api.js                  # Script that tests all CRUD APIs
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx        # Item count and total amount cards
│   │   │   ├── GroceryForm.jsx      # Add / edit form with validation
│   │   │   ├── SearchBar.jsx
│   │   │   ├── GroceryTable.jsx     # Table with Edit and Delete buttons
│   │   │   ├── Notification.jsx     # Success / error messages
│   │   │   └── ConfirmDialog.jsx    # "Delete this item?" popup
│   │   ├── services/
│   │   │   └── groceryApi.js        # All fetch() calls to the backend
│   │   ├── App.jsx                  # Main component: state, total, search
│   │   ├── App.css                  # All styles
│   │   ├── constants.js             # Categories and money formatting
│   │   └── main.jsx                 # Starts React
│   ├── .env                         # Backend API address
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
└── VIVA.md                          # Viva questions + demonstration guide
```

## 6. Software Requirements

| Software | Version | Check with |
|---|---|---|
| Node.js (includes npm) | 18 or newer | `node -v` and `npm -v` |
| MongoDB Community Server **or** a free MongoDB Atlas account | 6 or newer | `mongod --version` |
| A code editor (VS Code) | any | – |
| A web browser (Chrome, Edge, Firefox) | any | – |

Download Node.js: https://nodejs.org · MongoDB: https://www.mongodb.com/try/download/community

## 7. Installation Steps

Open the project folder in VS Code and use two terminals: one for the backend, one for the frontend.

### 7.1 Install backend dependencies
```bash
cd backend
npm install
```

### 7.2 Install frontend dependencies
```bash
cd frontend
npm install
```

### 7.3 Configure MongoDB

**Option A – Local MongoDB (recommended for demonstration)**
1. Install MongoDB Community Server. On Windows, choose "Install as a Service" so it starts automatically.
2. Make sure it is running. Windows: open *Services* and check that **MongoDB Server** is *Running*. macOS: `brew services start mongodb-community`. Linux: `sudo systemctl start mongod`.
3. The database `smart_grocery_db` is created automatically the first time you add an item. You do not need to create it.
4. Optional: install **MongoDB Compass** to see your data visually. Connect to `mongodb://127.0.0.1:27017`.

**Option B – MongoDB Atlas (cloud)**
1. Create a free account at https://www.mongodb.com/atlas and create a free cluster.
2. *Database Access* → add a database user (username + password).
3. *Network Access* → add your IP address (or `0.0.0.0/0` for learning only).
4. *Connect* → *Drivers* → copy the connection string and use it as `MONGO_URI` in the next step.

### 7.4 Create and configure the `.env` file (backend)

Inside the `backend` folder the file `.env` already exists. If it is missing, copy `.env.example` to `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_grocery_db
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
```

- `PORT` – the backend port.
- `MONGO_URI` – the database address. For Atlas use `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/smart_grocery_db?retryWrites=true&w=majority`.
- `CLIENT_URL` – address of the React app. Only these addresses are allowed to call the API (CORS).

The `.env` file keeps secrets out of the code. Never upload it to GitHub (it is listed in `.gitignore`).

The frontend has its own `.env` with `VITE_API_URL=http://localhost:5000/api`. Change it only if your backend uses another port.

## 8. How to Run

**Terminal 1 – Backend**
```bash
cd backend
npm run dev        # auto-restarts when you change code
# or: npm start
```
You should see:
```
MongoDB connected: 127.0.0.1/smart_grocery_db
Server running on http://localhost:5000
```

**Terminal 2 – Frontend**
```bash
cd frontend
npm run dev
```
Open **http://localhost:5173** in your browser.

> Always start MongoDB first, then the backend, then the frontend.

## 9. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/` | Check that the server is running | 200 |
| POST | `/api/groceries` | Add a new item | 201 Created |
| GET | `/api/groceries` | Get all items (newest first) | 200 OK |
| PUT | `/api/groceries/:id` | Update an item | 200 OK |
| DELETE | `/api/groceries/:id` | Delete an item | 200 OK |

Request body for POST and PUT:
```json
{ "name": "Tomatoes", "quantity": 2, "price": 40, "category": "Fruits & Vegetables" }
```

Error status codes used: **400** invalid data or invalid ID, **404** item/route not found, **409** duplicate item name, **503** database not connected, **500** unexpected server error.

Every response is JSON in the form `{ "success": true/false, "message": "...", "data": ... }`.

## 10. How to Test CRUD Operations

### 10.1 In the browser (manual test)
1. **Create** – fill the form and click *Add item*. A green message appears and the item shows in the table. Try an empty form to see validation errors.
2. **Read** – refresh the page (F5). The items are still there, because they are stored in MongoDB.
3. **Update** – click *Edit*, change the price, click *Save changes*. The table and total update.
4. **Delete** – click *Delete*, then *Delete item* in the popup. The item and its amount disappear.
5. **Search** – type part of an item name. Type something that does not exist to see the "No matching item found" message.
6. **Total** – check one item by hand: quantity 3 × price 50 = ₹150.00.

### 10.2 With the test script (automatic)
With the backend running, open a new terminal:
```bash
cd backend
npm run test:api
```
It runs 10 checks (create, validation, duplicate, read, update, invalid ID, unknown ID, delete) and prints PASS or FAIL.

### 10.3 With curl (optional)
```bash
curl -X POST http://localhost:5000/api/groceries -H "Content-Type: application/json" -d "{\"name\":\"Milk\",\"quantity\":2,\"price\":30,\"category\":\"Dairy & Eggs\"}"
curl http://localhost:5000/api/groceries
```
You can also use Postman or the VS Code extension *Thunder Client*.

### 10.4 In MongoDB Compass
Connect, open `smart_grocery_db` → `groceries`. Every item you add appears as a document.

## 11. Common Errors and Their Solutions

### 1. MongoDB connection failed
- **Why:** MongoDB is not running, or `MONGO_URI` is wrong.
- **How to identify:** The backend prints `MongoDB connection failed: connect ECONNREFUSED 127.0.0.1:27017` and stops.
- **Solution:**
  1. Start MongoDB. Windows: `Win + R` → `services.msc` → right-click **MongoDB Server** → Start. macOS: `brew services start mongodb-community`. Linux: `sudo systemctl start mongod`.
  2. Open `backend/.env` and check `MONGO_URI=mongodb://127.0.0.1:27017/smart_grocery_db`.
  3. Atlas users: check the username/password (special characters in the password must be URL-encoded) and that your IP is allowed in *Network Access*.
  4. Run `npm run dev` again.

### 2. Port already in use (`EADDRINUSE`)
- **Why:** Another program (or an old backend window) is already using port 5000 (or 5173 for the frontend).
- **How to identify:** `Port 5000 is already in use` or `Error: listen EADDRINUSE: address already in use :::5000`.
- **Solution:**
  - Easiest: change the port. In `backend/.env` set `PORT=5001`, and in `frontend/.env` set `VITE_API_URL=http://localhost:5001/api`. Restart both.
  - Or close the old program. Windows: `netstat -ano | findstr :5000` then `taskkill /PID <number> /F`. macOS/Linux: `lsof -i :5000` then `kill -9 <PID>`.
  - On macOS, port 5000 may be used by AirPlay Receiver – use 5001.

### 3. `npm install` errors
- **Why:** No internet, an old Node.js version, a corrupted cache, or running the command in the wrong folder.
- **How to identify:** Red `npm ERR!` text, e.g. `ENOENT package.json`, `EACCES`, `ERESOLVE`, or network timeouts.
- **Solution:**
  1. Check you are inside `backend` or `frontend` (the folder with `package.json`): `ls` or `dir`.
  2. Check `node -v` is 18 or newer; update Node.js if not.
  3. Clear and retry:
     ```bash
     npm cache clean --force
     rm -rf node_modules package-lock.json     # Windows: rmdir /s /q node_modules
     npm install
     ```
  4. If you see `ERESOLVE`, run `npm install --legacy-peer-deps`.
  5. Permission errors on Linux/macOS: do not use `sudo npm install`; fix folder ownership instead.

### 4. Missing dependencies (`Cannot find module ...`)
- **Why:** `npm install` was not run, or it was run in the wrong folder.
- **How to identify:** `Error: Cannot find module 'express'` (backend) or `Failed to resolve import "react"` (frontend).
- **Solution:** Run `npm install` in the folder that shows the error. To install one package by hand: `npm install express` (backend) or `npm install react react-dom` (frontend).

### 5. CORS errors
- **Why:** The browser blocks the React app because the backend does not allow its address.
- **How to identify:** Browser console (F12) shows `Access to fetch at 'http://localhost:5000/api/groceries' from origin 'http://localhost:5173' has been blocked by CORS policy`.
- **Solution:**
  1. In `backend/.env` make sure `CLIENT_URL` contains the exact address in your browser's address bar, including the port: `CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173`.
  2. If Vite started on another port (e.g. 5174), add that address too.
  3. Restart the backend after changing `.env`. (Changes to `.env` are not picked up automatically.)

### 6. Frontend unable to connect to backend
- **Why:** The backend is not running, or `VITE_API_URL` points to the wrong address.
- **How to identify:** The page shows *"Cannot connect to the server. Please check that the backend is running."* In the browser's Network tab, the request is red (`ERR_CONNECTION_REFUSED`).
- **Solution:**
  1. Open http://localhost:5000 in the browser. You should see `Smart Grocery List API is running.` If not, start the backend.
  2. Check `frontend/.env`: `VITE_API_URL=http://localhost:5000/api` (same port as the backend).
  3. **Restart the frontend** (`Ctrl + C`, then `npm run dev`) – Vite reads `.env` only at startup.

### 7. Data not saving in MongoDB
- **Why:** You are looking in the wrong database or collection, the backend is not connected, or the add request failed.
- **How to identify:** The item appears in the page but is missing in Compass, or it disappears after refresh.
- **Solution:**
  1. Check the backend terminal says `MongoDB connected: .../smart_grocery_db`.
  2. In Compass open database **smart_grocery_db** → collection **groceries** (Mongoose makes the name plural and lowercase) and click refresh.
  3. Check the red error message shown on the page after clicking *Add item*.
  4. Confirm `MONGO_URI` ends with the database name you expect.

### 8. API returning 404 errors
- **Why:** The URL or HTTP method is wrong.
- **How to identify:** Response is `{"success":false,"message":"Route not found: GET /api/grocery"}`.
- **Solution:** Use exactly `/api/groceries` (plural, with `/api` in front). Check the method: POST adds, GET reads, PUT updates, DELETE removes. For PUT and DELETE the ID must be at the end: `/api/groceries/<id>`.

### 9. Invalid MongoDB ID
- **Why:** The ID in the URL is not a 24-character MongoDB ObjectId (for example `/api/groceries/123`).
- **How to identify:** Status 400 with the message `Invalid item ID.`
- **Solution:** Copy the real `_id` from the GET response or Compass (like `64b64b64b64b64b64b64b64b`). If the ID is valid but the item was already removed, you get 404 `Item not found`.

### 10. Backend server not starting
- **Why:** MongoDB is not running, the port is busy, `.env` is missing, or the code has a syntax error.
- **How to identify:** The terminal shows an error and returns to the prompt, or `nodemon` says `app crashed - waiting for file changes`.
- **Solution:**
  1. Read the **first** error line in the terminal – it names the problem.
  2. `MONGO_URI is missing` → create `backend/.env` (section 7.4).
  3. `EADDRINUSE` → see error 2. `ECONNREFUSED` → see error 1. `Cannot find module` → see error 4.
  4. Make sure you run commands from inside `backend`: `node server.js` must find `server.js`.

### 11. White/blank page or "Failed to fetch" after a change
- **Why:** A typing mistake in a React file, or the frontend dev server stopped.
- **How to identify:** The Vite terminal shows a red error with the file name and line number.
- **Solution:** Fix the line shown, save, and the page reloads. If needed, restart with `npm run dev`.

## 12. Screenshots

Add your own screenshots to a `screenshots/` folder and update the paths.

| Screen | Screenshot |
|---|---|
| Dashboard with empty list | `![Empty list](screenshots/empty-list.png)` |
| Adding an item | `![Add item](screenshots/add-item.png)` |
| List with total amount | `![List](screenshots/list.png)` |
| Edit item | `![Edit](screenshots/edit.png)` |
| Delete confirmation | `![Delete](screenshots/delete.png)` |
| Search results | `![Search](screenshots/search.png)` |
| Mobile view | `![Mobile](screenshots/mobile.png)` |
| MongoDB Compass data | `![Compass](screenshots/compass.png)` |

## 13. Conclusion

The Smart Grocery Shopping List shows a complete MERN workflow: React shows the page and collects input, Express exposes REST APIs, Mongoose validates and saves data, and MongoDB stores it permanently. The project covers CRUD, validation, searching, calculation and error handling in a simple structure that is easy to extend, for example with user login, shopping-list sharing, or a "bought" checkbox.

For viva questions and the demonstration guide, read **VIVA.md**.
