const mongoose = require('mongoose');

const EmergencySchema = new mongoose.Schema({
  country: String,
  helplines: [{
    name: String,
    number: String,
    notes: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Emergency', EmergencySchema);
