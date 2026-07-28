import { useEffect, useState } from "react";
import API from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    qualification: "",
    experience: "",
    hospital: "",
    address: "",
    phone: "",
    fees: "",
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.doctors);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addDoctor = async (e) => {
    e.preventDefault();

    try {
      await API.post("/doctors/add", form);

      alert("Doctor Added Successfully");

      setForm({
        name: "",
        specialization: "",
        qualification: "",
        experience: "",
        hospital: "",
        address: "",
        phone: "",
        fees: "",
      });

      fetchDoctors();
    } catch (err) {
      console.log(err);
      alert("Error adding doctor");
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">👨‍⚕️ Doctors List</h2>

      {/* Search Box */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="🔍 Search Doctor by Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Doctor Form */}
      <form onSubmit={addDoctor} className="card p-4 mb-5 shadow">
        <h4 className="mb-3">Add Doctor</h4>

        <input
          className="form-control mb-2"
          placeholder="Doctor Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Specialization"
          name="specialization"
          value={form.specialization}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Qualification"
          name="qualification"
          value={form.qualification}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Experience"
          name="experience"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Hospital"
          name="hospital"
          value={form.hospital}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Address"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Fees"
          name="fees"
          value={form.fees}
          onChange={handleChange}
          required
        />

        <button className="btn btn-success">
          Add Doctor
        </button>
      </form>

      {/* Doctor Cards */}
      <div className="row">

        {doctors
          .filter((doctor) =>
            doctor.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((doctor) => (
            <div className="col-md-4 mb-4" key={doctor._id}>
              <div className="card shadow h-100 border-0">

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
                    <strong>Phone:</strong>{" "}
                    {doctor.phone}
                  </p>

                  <p>
                    <strong>Fees:</strong> ₹{doctor.fees}
                  </p>

                </div>
              </div>
            </div>
          ))}

      </div>
    </div>
  );
}

export default Doctors;