// All communication with the Express backend happens here using fetch().
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const GROCERIES_URL = `${API_URL}/groceries`;

// Sends a request and converts any problem into an Error with a friendly message.
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch() fails like this when the backend is not running or the address is wrong
    throw new Error("Cannot connect to the server. Please check that the backend is running.");
  }

  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const error = new Error(body?.message || "Something went wrong. Please try again.");
    error.fieldErrors = body?.errors || {};
    throw error;
  }
  return body;
}

export const getGroceries = async () => (await request(GROCERIES_URL)).data;

export const addGrocery = (item) =>
  request(GROCERIES_URL, { method: "POST", body: JSON.stringify(item) });

export const updateGrocery = (id, item) =>
  request(`${GROCERIES_URL}/${id}`, { method: "PUT", body: JSON.stringify(item) });

export const deleteGrocery = (id) => request(`${GROCERIES_URL}/${id}`, { method: "DELETE" });
