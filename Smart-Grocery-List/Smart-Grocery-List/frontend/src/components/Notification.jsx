// A small message shown at the top of the screen (green = success, red = error).
function Notification({ notice, onClose }) {
  if (!notice) return null;
  return (
    <div className={`toast toast-${notice.type}`} role={notice.type === "error" ? "alert" : "status"}>
      <span>{notice.message}</span>
      <button onClick={onClose} aria-label="Close message">×</button>
    </div>
  );
}

export default Notification;
