import { useEffect, useState } from "react";
import API from "../services/api";

function Appointments() {
  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    doctor: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.doctors || []);
    } catch (err) {
      console.log(err);
      alert("Unable to load doctors");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const bookAppointment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/appointments/book",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ " + res.data.message);

      setForm({
        doctor: "",
        date: "",
        time: "",
      });

    } catch (err) {
      console.log(err);
      alert("Booking Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        📅 Book Appointment
      </h2>

      <div className="alert alert-success text-center">
        <strong>Total Doctors Available :</strong> {doctors.length}
      </div>

      {/* Doctors List */}

      <div className="row mb-5">

        {doctors.map((doctor) => (
          <div
            className="col-md-4 mb-3"
            key={doctor._id}
          >
            <div className="card shadow h-100">

              <div className="card-body">

                <h4 className="text-success">
                  👨‍⚕️ {doctor.name}
                </h4>

                <hr />

                <p>
                  <strong>Specialization:</strong>{" "}
                  {doctor.specialization}
                </p>

                <p>
                  <strong>Qualification:</strong>{" "}
                  {doctor.qualification}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {doctor.experience} Years
                </p>

                <p>
                  <strong>Hospital:</strong>{" "}
                  {doctor.hospital}
                </p>

                <p>
                  <strong>Fees:</strong> ₹{doctor.fees}
                </p>

              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Appointment Form */}

      <form
        onSubmit={bookAppointment}
        className="card shadow p-4"
      >

        <h4 className="mb-3">
          Select Doctor
        </h4>

        <select
          className="form-control mb-3"
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          required
        >
          <option value="">
            Choose Doctor
          </option>

          {doctors.map((doctor) => (
            <option
              key={doctor._id}
              value={doctor._id}
            >
              {doctor.name} - {doctor.specialization}
            </option>
          ))}

        </select>

        <input
          type="date"
          className="form-control mb-3"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          className="form-control mb-3"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />

        <button
          className="btn btn-success btn-lg"
        >
          📅 Book Appointment
        </button>

      </form>

    </div>
  );
}

export default Appointments;