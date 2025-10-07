import React, { useState, useEffect } from "react";
import Cashier from "./Cashier";
import CustomerList from "./CustomerList";
import "./App.css";

function App() {
  const [queue, setQueue] = useState([]);
  const [cashiers, setCashiers] = useState([
    { type: "Priority", serving: null, line: [] },
    { type: "Regular", serving: null, line: [] },
    { type: "Regular", serving: null, line: [] },
  ]);
  const [nextId, setNextId] = useState(0);

  const addCustomer = () => {
    setQueue([
      ...queue,
      {
        id: nextId,
        serviceTime: Math.floor(Math.random() * 96) + 5,
        type: Math.random() > 0.5 ? "Priority" : "Normal",
      },
    ]);
    setNextId(nextId + 1);
  };

  const assignCustomer = () => {
    if (queue.length === 0) return;
    const customer = queue[0];
    setQueue(queue.slice(1));

    const newCashiers = [...cashiers];
    let index = 0;
    if (customer.type === "Normal") {
      index = newCashiers[1].line.length <= newCashiers[2].line.length ? 1 : 2;
    }
    const cashier = newCashiers[index];
    const newLine = [...cashier.line, customer];
    const serving = cashier.serving || newLine.shift();
    newCashiers[index] = { ...cashier, line: newLine, serving };
    setCashiers(newCashiers);
  };

  const assignAllCustomers = () => {
  if (queue.length === 0) return;

  let newQueue = [...queue];
  let newCashiers = [...cashiers];

  while (newQueue.length > 0) {
    const customer = newQueue.shift();

    let index = 0;
    if (customer.type === "Normal") {
      index = newCashiers[1].line.length <= newCashiers[2].line.length ? 1 : 2;
    }

    const cashier = newCashiers[index];
    const newLine = [...cashier.line, customer];
    const serving = cashier.serving || newLine.shift();

    newCashiers[index] = { ...cashier, line: newLine, serving };
  }
  setQueue([]);
  setCashiers(newCashiers);
};

  useEffect(() => {
    const timer = setInterval(() => {
      const newCashiers = cashiers.map(cashier => {
        if (!cashier.serving) return cashier;
        const time = cashier.serving.serviceTime - 1;
        if (time > 0) return { ...cashier, serving: { ...cashier.serving, serviceTime: time } };
        const [next, ...rest] = cashier.line;
        return { ...cashier, serving: next || null, line: rest };
      });
      setCashiers(newCashiers);
    }, 1000);

    return () => clearInterval(timer);
  }, [cashiers]);

  return (
    <div className="app-container">
      <h1 className="title">Cashier Queue</h1>

      <div className="button-group">
        <button onClick={addCustomer}>Add Customer</button>
        <button onClick={assignCustomer}>Assign Customer</button>
        <button onClick={assignAllCustomers}>Assign All Customers</button>
      </div>

      <CustomerList queue={queue} />

      <div className="cashiers">
        <Cashier data={cashiers[0]} />
        <Cashier data={cashiers[1]} />
        <Cashier data={cashiers[2]} />
      </div>
    </div>
  );
}

export default App;
