import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Subscription() {
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      client: "mahananda Paik",
      plan: "3 Months",
      amount: 6000,
      status: "Active",
    },
  ]);

  const [client, setClient] = useState("");
  const [plan, setPlan] = useState("1 Month");
  const [amount, setAmount] = useState("");
  const [editId, setEditId] = useState(null);

  function saveSubscription() {
  if (!client || !amount) {
    alert("Fill all fields");
    return;
  }

  if (editId === null) {
    const newSubscription = {
      id: Date.now(),
      client,
      plan,
      amount,
      status: "Active",
    };

    setSubscriptions([...subscriptions, newSubscription]);
  } else {
    const updated = subscriptions.map((subscription) =>
      subscription.id === editId
        ? {
            ...subscription,
            client,
            plan,
            amount,
          }
        : subscription
    );

    setSubscriptions(updated);
    setEditId(null);
  }

  setClient("");
  setPlan("1 Month");
  setAmount("");
}

  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="main">
          <div className="page-header">
            <h1>Subscriptions</h1>

            <button onClick={saveSubscription}>
            {editId ? "Update Plan" : "Assign Plan"}
        </button>
          </div>

          <div className="form">

            <input
              type="text"
              placeholder="Client Name"
              value={client}
              onChange={(e) => setClient(e.target.value)}
            />

            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
            >
              <option>1 Month</option>
              <option>3 Months</option>
              <option>6 Months</option>
              <option>Custom</option>
            </select>

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

          </div>

          <table className="client-table">

            <thead>

              <tr>
                <th>Client</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>

            </thead>

            

             <tbody>
  {subscriptions.map((subscription) => (
    <tr key={subscription.id}>
      <td>{subscription.client}</td>
      <td>{subscription.plan}</td>
      <td>₹{subscription.amount}</td>
      <td>{subscription.status}</td>

      <td>
        <button
          onClick={() => editSubscription(subscription.id)}
        >
          Edit
        </button>
      </td>
    </tr>
  ))}
</tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default Subscription;