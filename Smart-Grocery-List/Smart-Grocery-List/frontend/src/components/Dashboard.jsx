import { formatMoney } from "../constants";

// Shows the number of items and the grand total of the whole list.
function Dashboard({ itemCount, grandTotal }) {
  return (
    <section className="dashboard" aria-label="Shopping summary">
      <div className="stat-card">
        <p className="stat-label">Total items</p>
        <p className="stat-value">{itemCount}</p>
      </div>
      <div className="stat-card total-card">
        <p className="stat-label">Total shopping amount</p>
        <p className="stat-value">{formatMoney(grandTotal)}</p>
      </div>
    </section>
  );
}

export default Dashboard;
