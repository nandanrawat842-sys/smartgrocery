import { useState, useEffect, useMemo } from "react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import GroceryForm from "./components/GroceryForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import GroceryTable from "./components/GroceryTable.jsx";
import Notification from "./components/Notification.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";
import * as api from "./services/groceryApi.js";

function App() {
  const [groceries, setGroceries] = useState([]);   // all items from MongoDB
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [notice, setNotice] = useState(null);

  // Show a message for 4 seconds
  const showNotice = (type, message) => setNotice({ type, message });
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  // Load all items from the backend when the page opens
  const loadGroceries = async () => {
    setLoading(true);
    setLoadError("");
    try {
      setGroceries(await api.getGroceries());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadGroceries();
  }, []);

  // Total number of items and grand total (quantity x price for every item)
  const grandTotal = useMemo(() => {
    const total = groceries.reduce((sum, item) => sum + item.quantity * item.price, 0);
    return Math.round(total * 100) / 100;
  }, [groceries]);

  // Search: keep only items whose name contains the typed text
  const visibleItems = useMemo(() => {
    const text = search.trim().toLowerCase();
    if (!text) return groceries;
    return groceries.filter((item) => item.name.toLowerCase().includes(text));
  }, [groceries, search]);

  // Add a new item, or save changes when an item is being edited
  const handleSave = async (itemData) => {
    setSaving(true);
    setServerErrors({});
    try {
      if (editingItem) {
        const result = await api.updateGrocery(editingItem._id, itemData);
        setGroceries(groceries.map((g) => (g._id === editingItem._id ? result.data : g)));
        setEditingItem(null);
        showNotice("success", result.message);
      } else {
        const result = await api.addGrocery(itemData);
        setGroceries([result.data, ...groceries]);
        showNotice("success", result.message);
      }
      return true;
    } catch (error) {
      setServerErrors(error.fieldErrors || {});
      showNotice("error", error.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setServerErrors({});
    document.getElementById("grocery-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDeleteConfirmed = async () => {
    setDeleting(true);
    try {
      const result = await api.deleteGrocery(deleteTarget._id);
      setGroceries(groceries.filter((g) => g._id !== deleteTarget._id));
      if (editingItem && editingItem._id === deleteTarget._id) setEditingItem(null);
      showNotice("success", result.message);
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <Navbar />
      <Notification notice={notice} onClose={() => setNotice(null)} />

      <main className="container">
        <Dashboard itemCount={groceries.length} grandTotal={grandTotal} />

        <div className="layout">
          <GroceryForm
            editingItem={editingItem}
            onSubmit={handleSave}
            onCancel={() => setEditingItem(null)}
            saving={saving}
            serverErrors={serverErrors}
          />

          <section className="panel list-panel">
            <div className="list-header">
              <h2>Your shopping list</h2>
              <SearchBar value={search} onChange={setSearch} />
            </div>

            {loading ? (
              <p className="status-text">Loading your list...</p>
            ) : loadError ? (
              <div className="empty error-box">
                <p className="empty-title">Could not load your list</p>
                <p>{loadError}</p>
                <button className="btn btn-primary" onClick={loadGroceries}>Try again</button>
              </div>
            ) : (
              <>
                {search.trim() && visibleItems.length > 0 && (
                  <p className="status-text">Showing {visibleItems.length} of {groceries.length} items</p>
                )}
                <GroceryTable
                  items={visibleItems}
                  totalInList={groceries.length}
                  isSearching={Boolean(search.trim())}
                  onEdit={handleEdit}
                  onDelete={setDeleteTarget}
                />
              </>
            )}
          </section>
        </div>
      </main>

      <ConfirmDialog
        item={deleteTarget}
        busy={deleting}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default App;
