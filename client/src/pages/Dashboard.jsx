import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments/doctor");
      setAppointments(res.data.appointments || []);
    } catch (err) {
      console.log(err);
      alert("Error Loading Dashboard");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await API.put(`/appointments/${id}/status`, {
        status,
      });

      alert(res.data.message);
      fetchAppointments();
    } catch (err) {
      console.log(err);
      alert("Status Update Failed");
    }
  };

  const getBadge = (status) => {
    if (status === "Approved") return "bg-success";
    if (status === "Rejected") return "bg-danger";
    return "bg-warning text-dark";
  };

  // Statistics
  const pending = appointments.filter(
    (a) => a.status === "Pending"
  ).length;

  const approved = appointments.filter(
    (a) => a.status === "Approved"
  ).length;

  const rejected = appointments.filter(
    (a) => a.status === "Rejected"
  ).length;

  return (
    <div className="container mt-5">

      <h2 className="text-center text-success fw-bold mb-4">
        👨‍⚕️ Doctor Dashboard
      </h2>

      {/* Statistics Cards */}

      <div className="row mb-4">

        <div className="col-md-3 mb-3">
          <div className="card shadow border-0 bg-primary text-white">
            <div className="card-body text-center">
              <h5>Total</h5>
              <h2>{appointments.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow border-0 bg-warning">
            <div className="card-body text-center">
              <h5>Pending</h5>
              <h2>{pending}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow border-0 bg-success text-white">
            <div className="card-body text-center">
              <h5>Approved</h5>
              <h2>{approved}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow border-0 bg-danger text-white">
            <div className="card-body text-center">
              <h5>Rejected</h5>
              <h2>{rejected}</h2>
            </div>
          </div>
        </div>

      </div>

      {appointments.length === 0 ? (

        <div className="alert alert-info text-center">
          No Appointments Found
        </div>

      ) : (

        <div className="row">

          {appointments.map((appointment) => (

            <div
              className="col-md-4 mb-4"
              key={appointment._id}
            >
              <div className="card shadow-lg border-0 h-100">

                <div className="card-body">

                  <h4 className="text-success mb-3">
                    👨‍⚕️ {appointment.doctor.name}
                  </h4>

                  <hr />

                  <p>
                    <strong>👤 Patient :</strong>{" "}
                    {appointment.patient.name}
                  </p>

                  <p>
                    <strong>📧 Email :</strong>{" "}
                    {appointment.patient.email}
                  </p>

                  <p>
                    <strong>📅 Date :</strong>{" "}
                    {new Date(
                      appointment.date
                    ).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>🕒 Time :</strong>{" "}
                    {appointment.time}
                  </p>

                  <p>
                    <strong>Status :</strong>{" "}
                    <span
                      className={`badge ${getBadge(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                  </p>

                  <div className="d-flex gap-2 mt-4">

                    <button
                      className="btn btn-success w-50"
                      onClick={() =>
                        updateStatus(
                          appointment._id,
                          "Approved"
                        )
                      }
                    >
                      ✅ Approve
                    </button>

                    <button
                      className="btn btn-danger w-50"
                      onClick={() =>
                        updateStatus(
                          appointment._id,
                          "Rejected"
                        )
                      }
                    >
                      ❌ Reject
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Dashboard;