import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div
        style={{
          backgroundImage:
            "linear-gradient(rgba(25,135,84,0.75), rgba(25,135,84,0.75)), url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
          padding: "120px 20px",
        }}
      >
        <h1 style={{ fontSize: "60px", fontWeight: "bold" }}>
          Rural Healthcare Outreach
        </h1>

        <p style={{ fontSize: "28px", marginTop: "20px" }}>
          Providing quality healthcare services to rural communities.
        </p>

        <div style={{ marginTop: "40px" }}>
          <Link to="/appointments">
            <button
              style={{
                padding: "15px 30px",
                fontSize: "20px",
                marginRight: "15px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Book Appointment
            </button>
          </Link>

          <Link to="/doctors">
            <button
              style={{
                padding: "15px 30px",
                fontSize: "20px",
                borderRadius: "8px",
                border: "2px solid white",
                background: "transparent",
                color: "white",
                cursor: "pointer",
              }}
            >
              View Doctors
            </button>
          </Link>
        </div>
      </div>

      {/* Why Choose Us */}
      <div style={{ padding: "70px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: "45px", marginBottom: "50px" }}>
          Why Choose Us?
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "320px",
              padding: "30px",
              boxShadow: "0px 0px 10px #ccc",
              borderRadius: "10px",
            }}
          >
            <h1>👨‍⚕️</h1>
            <h3>Expert Doctors</h3>
            <p>
              Experienced doctors from multiple specializations.
            </p>
          </div>

          <div
            style={{
              width: "320px",
              padding: "30px",
              boxShadow: "0px 0px 10px #ccc",
              borderRadius: "10px",
            }}
          >
            <h1>📅</h1>
            <h3>Easy Appointment</h3>
            <p>
              Book appointments online within seconds.
            </p>
          </div>

          <div
            style={{
              width: "320px",
              padding: "30px",
              boxShadow: "0px 0px 10px #ccc",
              borderRadius: "10px",
            }}
          >
            <h1>🏥</h1>
            <h3>Rural Healthcare</h3>
            <p>
              Healthcare services specially designed for rural areas.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div
        style={{
          background: "#198754",
          color: "white",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            textAlign: "center",
          }}
        >
          <div>
            <h1>50+</h1>
            <p>Doctors</p>
          </div>

          <div>
            <h1>500+</h1>
            <p>Appointments</p>
          </div>

          <div>
            <h1>1000+</h1>
            <p>Patients</p>
          </div>

          <div>
            <h1>20+</h1>
            <p>Villages Served</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;