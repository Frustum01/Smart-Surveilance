const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema({
   
  weaponType: String,
  confidence: Number,

  ipfsCID: {
    type: String,
    required: true
  },

  ipfsUrl: String,

  createdAt: {
    type: Date,
    default: Date.now
  }


});

module.exports = mongoose.model("alert", alertSchema);
