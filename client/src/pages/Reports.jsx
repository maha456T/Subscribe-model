import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Reports() {

  const totalSessions = 30;
  const attendedSessions = 24;
  const missedSessions = totalSessions - attendedSessions;

  const attendance =
    ((attendedSessions / totalSessions) * 100).toFixed(0);

  const totalAmount = 6000;
  const paidAmount = 4000;
  const remainingAmount = totalAmount - paidAmount;

  return (
    <div className="container">

      <Sidebar />

      <div className="content">

        <Navbar />

        <div className="main">

          <h1>Monthly Report</h1>

          <div className="report-grid">

            <div className="report-card">
              <h3>Total Sessions</h3>
              <h2>{totalSessions}</h2>
            </div>

            <div className="report-card">
              <h3>Attended</h3>
              <h2>{attendedSessions}</h2>
            </div>

            <div className="report-card">
              <h3>Missed</h3>
              <h2>{missedSessions}</h2>
            </div>

            <div className="report-card">
              <h3>Attendance</h3>
              <h2>{attendance}%</h2>
            </div>

          </div>

          <table className="client-table">

            <thead>

              <tr>
                <th>Client</th>
                <th>Total Amount</th>
                <th>Paid</th>
                <th>Remaining</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Mahananda Paik</td>
                <td>₹{totalAmount}</td>
                <td>₹{paidAmount}</td>
                <td>₹{remainingAmount}</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Reports;