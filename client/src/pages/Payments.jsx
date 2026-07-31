import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Payments() {
  const [payments, setPayments] = useState([
    {
      id: 1,
      client: "Mahananda paik",
      total: 6000,
      paid: 4000,
      mode: "UPI",
    },
  ]);

  const [client, setClient] = useState("");
  const [total, setTotal] = useState("");
  const [paid, setPaid] = useState("");
  const [mode, setMode] = useState("Cash");

  function addPayment() {
    if (!client || !total || !paid) {
      alert("Please fill all fields");
      return;
    }

    const newPayment = {
      id: Date.now(),
      client,
      total: Number(total),
      paid: Number(paid),
      mode,
    };

    setPayments([...payments, newPayment]);

    setClient("");
    setTotal("");
    setPaid("");
    setMode("Cash");
  }

  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="main">
          <div className="page-header">
            <h1>Payments</h1>

            <button onClick={addPayment}>
              Record Payment
            </button>
          </div>

          <div className="form">
  <input
    type="text"
    placeholder="Client Name"
    value={client}
    onChange={(e) => setClient(e.target.value)}
  />

  <input
    type="number"
    placeholder="Total Amount"
    value={total}
    onChange={(e) => setTotal(e.target.value)}
  />

  <input
    type="number"
    placeholder="Amount Paid"
    value={paid}
    onChange={(e) => setPaid(e.target.value)}
  />

  <select
    value={mode}
    onChange={(e) => setMode(e.target.value)}
  >
    <option>Cash</option>
    <option>UPI</option>
    <option>Card</option>
  </select>
</div>

         <table className="client-table">
  <thead>
    <tr>
      <th>Client</th>
      <th>Total</th>
      <th>Paid</th>
      <th>Remaining</th>
      <th>Mode</th>
    </tr>
  </thead>

  <tbody>
    {payments.map((payment) => (
      <tr key={payment.id}>
        <td>{payment.client}</td>
        <td>₹{payment.total}</td>
        <td>₹{payment.paid}</td>
        <td>₹{payment.total - payment.paid}</td>
        <td>{payment.mode}</td>
      </tr>
    ))}
  </tbody>
</table>

        </div>
      </div>
    </div>
  );
}

export default Payments;