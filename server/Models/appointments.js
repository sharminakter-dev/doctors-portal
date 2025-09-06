const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const appointmentSchema = Schema({}, {strict:false});

const Appointment  = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment