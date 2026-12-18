// Asks "Are you sure?" before an item is deleted.
function ConfirmDialog({ item, onConfirm, onCancel, busy }) {
  if (!item) return null;
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="dialog">
        <h2 id="confirm-title">Delete this item?</h2>
        <p>
          <strong>{item.name}</strong> will be removed from your list and from the database. This cannot be undone.
        </p>
        <div className="form-actions">
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Deleting..." : "Delete item"}
          </button>
          <button className="btn btn-ghost" onClick={onCancel} disabled={busy}>Keep item</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
