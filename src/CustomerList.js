import React from "react";
import "./CustomerList.css";

function CustomerList({ queue }) {
  return (
    <div className="customer-list">
      <h2>Waiting Queue</h2>
      {queue.length === 0 ? (
        <p className="empty">No customers waiting.</p>
      ) : (
        <div className="customer-grid">
          {queue.map(c => (
            <p
              key={c.id}
              className={c.type === "Priority" ? "priority" : "normal"}
            >
              ID: {c.id} | {c.serviceTime}s
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomerList;
