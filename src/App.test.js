import React, { useState, useEffect } from "react";
import Cashier from "./Cashier";
import CustomerList from "./CustomerList";

function App() {
  const [queue, setQueue] = useState([]);
  const [cashiers, setCashiers] = useState([
    { type: "Priority", serving: null, line: [] },
    { type: "Regular", serving: null, line: [] },
    { type: "Regular", serving: null, line: [] },
  ]);

  // Add customer to waiting queue
  const addCustomer = () => {
    const newCustomer = {
      id: queue.length + 1,
      serviceTime: Math.floor(Math.random() * 496) + 5, // 5–500
      type: Math.random() > 0.5 ? "Priority" : "Normal",
    };
    setQueue([...queue, newCustomer]);
  };

  // Assign one customer
  const assignCustomer = () => {
    if (queue.length === 0) return;

    const customer = queue[0];
    setQueue(queue.slice(1));

    setCashiers(prev => {
      const newCashiers = [...prev];

      let targetIndex;
      if (customer.type === "Priority") {
        targetIndex = 0; // Priority cashier
      } else {
        // Choose shortest queue among regulars
        const reg1 = newCashiers[1].line.length;
        const reg2 = newCashiers[2].line.length;
        targetIndex = reg1 <= reg2 ? 1 : 2;
      }

      newCashiers[targetIndex].line.push(customer);
      if (!newCashiers[targetIndex].serving) {
        newCashiers[targetIndex].serving = newCashiers[targetIndex].line.shift();
      }

      return newCashiers;
    });
  };

  // Assign all customers in waiting queue
  const assignAllCustomers = () => {
    while (queue.length > 0) {
      assignCustomer();
    }
  };

  // Countdown timer for serving customers
  useEffect(() => {
    const timer = setInterval(() => {
      setCashiers(prev =>
        prev.map(cashier => {
          if (cashier.serving) {
            const updatedTime = cashier.serving.serviceTime - 1;
            if (updatedTime > 0) {
              cashier.serving = { ...cashier.serving, serviceTime: updatedTime };
            } else {
              cashier.serving = cashier.line.shift() || null;
            }
          }
          return { ...cashier };
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cashier Queue</h2>
      <button onClick={addCustomer}>Add Customer</button>
      <button onClick={assignCustomer}>Assign Customer</button>
      <button onClick={assignAllCustomers}>Assign All Customer</button>

      <CustomerList queue={queue} />

      <h3>Priority Cashier</h3>
      <Cashier data={cashiers[0]} />

      <h3>Regular Cashier</h3>
      <Cashier data={cashiers[1]} />

      <h3>Regular Cashier</h3>
      <Cashier data={cashiers[2]} />
    </div>
  );
}

export default App;
