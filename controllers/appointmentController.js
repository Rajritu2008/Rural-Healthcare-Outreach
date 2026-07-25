const Appointment = require("../models/Appointment");

// Book Appointment
const bookAppointment = async (req, res) => {
  try {
    const { doctor, date, time } = req.body;

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      date,
      time,
    });

    res.status(201).json({
      message: "Appointment Booked Successfully",
      appointment,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get My Appointments (Patient)
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user.id,
    })
      .populate("doctor")
      .populate("patient", "name email");

    res.status(200).json({
      message: "Appointments Fetched Successfully",
      total: appointments.length,
      appointments,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get All Appointments (Doctor Dashboard)
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctor")
      .populate("patient", "name email");

    res.status(200).json({
      message: "Doctor Dashboard",
      total: appointments.length,
      appointments,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
};