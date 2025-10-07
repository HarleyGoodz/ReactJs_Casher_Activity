import React from "react";
import "./Cashier.css";

function Cashier({ data }) {
  return (
    <div className="cashier-card">
      <h2>{data.type} Cashier</h2>
      {data.serving ? (
        <p className="serving">
          Serving: <br/><strong>Customer {data.serving.id}</strong><br/>
          ({data.serving.serviceTime}s left)
        </p>
      ) : (
        <p className="idle">Idle Cashier</p>
      )}

      <div className="queue-list">
        {data.line.length > 0 && <strong>Queue:</strong>}
        {data.line.map(c => (
          <p
            key={c.id}
            className={c.type === "Priority" ? "priority" : "normal"}
          >
            Customer {c.id} ({c.serviceTime}s)
          </p>
        ))}
      </div>
    </div>
  );
}

export default Cashier;
