import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Sessions() {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      client: "Mahananda Paik",
      date: "2026-07-29",
      status: "Present",
      note: "Completed full session",
    },
  ]);

  const [client, setClient] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [note, setNote] = useState("");

  function addSession() {
    if (!client || !date) {
      alert("Please fill all fields");
      return;
    }

    const newSession = {
      id: Date.now(),
      client,
      date,
      status,
      note,
    };

    setSessions([...sessions, newSession]);

    setClient("");
    setDate("");
    setStatus("Present");
    setNote("");
  }

  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="main">

          <div className="page-header">
            <h1>Sessions</h1>

            <button onClick={addSession}>
              Save Session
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
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Present</option>
              <option>Absent</option>
            </select>

            <input
              type="text"
              placeholder="Session Note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

          </div>

          <table className="client-table">

            <thead>

              <tr>
                <th>Client</th>
                <th>Date</th>
                <th>Status</th>
                <th>Note</th>
              </tr>

            </thead>

            <tbody>

              {sessions.map((session) => (

                <tr key={session.id}>

                  <td>{session.client}</td>

                  <td>{session.date}</td>

                  <td>{session.status}</td>

                  <td>{session.note}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default Sessions;