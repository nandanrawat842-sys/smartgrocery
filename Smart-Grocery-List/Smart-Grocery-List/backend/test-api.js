// A simple script that tests all CRUD APIs. Start the backend first, then run: npm run test:api
const BASE = process.env.API_URL || "http://localhost:5000/api/groceries";
let passed = 0;
let failed = 0;

const check = (title, condition) => {
  if (condition) { passed++; console.log(`  PASS  ${title}`); }
  else { failed++; console.log(`  FAIL  ${title}`); }
};

const call = async (method, path = "", body) => {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, json: await res.json() };
};

(async () => {
  console.log("Testing Smart Grocery API at", BASE, "\n");
  const name = `Test Apples ${Date.now()}`;

  let r = await call("POST", "", { name, quantity: 3, price: 50, category: "Fruits & Vegetables" });
  check("POST creates an item (201)", r.status === 201 && r.json.data._id);
  const id = r.json.data._id;

  r = await call("POST", "", { name: "", quantity: 0, price: -5, category: "" });
  check("POST rejects empty/invalid data (400)", r.status === 400 && r.json.errors.name && r.json.errors.quantity && r.json.errors.price && r.json.errors.category);

  r = await call("POST", "", { name: name.toUpperCase(), quantity: 1, price: 10, category: "Dairy" });
  check("POST rejects a duplicate name (409)", r.status === 409);

  r = await call("GET");
  check("GET returns the list (200)", r.status === 200 && r.json.data.some((g) => g._id === id));

  r = await call("PUT", `/${id}`, { name, quantity: 4, price: 55, category: "Fruits & Vegetables" });
  check("PUT updates the item (200)", r.status === 200 && r.json.data.quantity === 4 && r.json.data.price === 55);

  r = await call("PUT", "/123", { name, quantity: 1, price: 1, category: "Dairy" });
  check("PUT with invalid ID returns 400", r.status === 400);

  r = await call("PUT", "/64b64b64b64b64b64b64b64b", { name: "Ghost", quantity: 1, price: 1, category: "Dairy" });
  check("PUT with unknown ID returns 404", r.status === 404);

  r = await call("DELETE", `/${id}`);
  check("DELETE removes the item (200)", r.status === 200);

  r = await call("DELETE", `/${id}`);
  check("DELETE again returns 404", r.status === 404);

  r = await call("GET");
  check("Deleted item is gone from the list", !r.json.data.some((g) => g._id === id));

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error("Could not reach the API. Is the backend running?", e.message);
  process.exit(1);
});
