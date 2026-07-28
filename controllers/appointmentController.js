const Appointment = require("../models/Appointment");

// ==============================
// Book Appointment
// ==============================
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

// ==============================
// Patient Appointments
// ==============================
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

// ==============================
// Doctor Dashboard
// ==============================
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctor: req.user.id,
    })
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

// ==============================
// Update Appointment Status
// ==============================
const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment Not Found",
      });
    }

    appointment.status = status;

    await appointment.save();

    res.status(200).json({
      message: "Appointment Status Updated Successfully",
      appointment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==============================
// Cancel Appointment
// ==============================
const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment Not Found",
      });
    }

    await Appointment.findByIdAndDelete(id);

    res.status(200).json({
      message: "Appointment Cancelled Successfully",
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
  updateAppointmentStatus,
  cancelAppointment,
};