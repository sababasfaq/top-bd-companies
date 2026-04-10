const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    sector: {
      type: String,
      required: true
    },
    logo: {
      type: String,
      required: true
    },
    headquarters: {
      type: String,
      required: true
    },
    founded: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);