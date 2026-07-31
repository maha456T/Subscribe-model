import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useEffect, useState } from "react";

function Clients() {
  const [clients, setClients] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState("1 Month");
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/clients");
      setClients(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const addClient = async () => {
    if (!name || !phone || !plan) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/clients", {
        name,
        phone,
        plan,
      });

      fetchClients();

      setName("");
      setPhone("");
      setPlan("1 Month");
    } catch (error) {
      console.error(error);
      alert("Failed to add client");
    }
  };

  const updateClient = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/clients/${editingId}`,
        {
          name,
          phone,
          plan,
        }
      );

      fetchClients();

      setEditingId(null);
      setName("");
      setPhone("");
      setPlan("1 Month");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteClient = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/clients/${id}`);
      fetchClients();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="main">
          <div className="page-header">
            <h1>Clients</h1>

            <button onClick={editingId ? updateClient : addClient}>
              {editingId ? "Update Client" : "Save Client"}
            </button>
          </div>

          <div className="form">
            <input
              type="text"
              placeholder="Client Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <select value={plan} onChange={(e) => setPlan(e.target.value)}>
              <option>1 Month</option>
              <option>3 Months</option>
              <option>6 Months</option>
            </select>
          </div>

          <table className="client-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client._id}>
                  <td>{client.name}</td>
                  <td>{client.phone}</td>
                  <td>{client.plan}</td>

                  <td>
                    <span className="status active">
                      {client.status}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => {
                        setEditingId(client._id);
                        setName(client.name);
                        setPhone(client.phone);
                        setPlan(client.plan);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteClient(client._id)}
                      style={{ marginLeft: "10px" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {clients.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No Clients Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Clients;