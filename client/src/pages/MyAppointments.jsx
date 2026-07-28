import { useEffect, useState } from "react";
import API from "../services/api";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments/my");
      setAppointments(res.data.appointments || []);
    } catch (err) {
      console.log(err);
      alert("Error loading appointments");
    }
  };

  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      const res = await API.delete(`/appointments/${id}`);

      alert(res.data.message);
      fetchAppointments();
    } catch (err) {
      console.log(err);
      alert("Cancel Failed");
    }
  };

  const getBadge = (status) => {
    if (status === "Approved") return "bg-success";
    if (status === "Rejected") return "bg-danger";
    return "bg-warning text-dark";
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">
        📅 My Appointments
      </h2>

      <div className="alert alert-primary text-center">
        <strong>Total Appointments:</strong> {appointments.length}
      </div>

      {appointments.length === 0 ? (
        <div className="alert alert-info text-center">
          No Appointments Found
        </div>
      ) : (
        <div className="row">
          {appointments.map((appointment) => (
            <div className="col-md-4 mb-4" key={appointment._id}>
              <div className="card shadow border-0 h-100">
                <div className="card-body">

                  <h4 className="text-success">
                    👨‍⚕️ {appointment.doctor.name}
                  </h4>

                  <hr />

                  <p>
                    <strong>🩺 Specialization:</strong>{" "}
                    {appointment.doctor.specialization}
                  </p>

                  <p>
                    <strong>📅 Date:</strong>{" "}
                    {new Date(appointment.date).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>🕒 Time:</strong>{" "}
                    {appointment.time}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={`badge ${getBadge(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </p>

                  <button
                    className="btn btn-danger w-100 mt-3"
                    onClick={() => cancelAppointment(appointment._id)}
                  >
                    ❌ Cancel Appointment
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;