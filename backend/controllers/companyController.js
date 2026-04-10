const Company = require("../models/Company");

const getCompanies = async (req, res) => {
  try {
    const { search = "", sector = "" } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (sector) {
      query.sector = { $regex: sector, $options: "i" };
    }

    const companies = await Company.find(query).sort({ createdAt: -1 });
    res.status(200).json(companies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch companies" });
  }
};

const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.status(200).json(company);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch company" });
  }
};

const addCompany = async (req, res) => {
  try {
    const { name, sector, logo, headquarters, founded } = req.body;

    const newCompany = new Company({
      name,
      sector,
      logo,
      headquarters,
      founded
    });

    const savedCompany = await newCompany.save();
    res.status(201).json(savedCompany);
  } catch (error) {
    res.status(500).json({ message: "Failed to add company" });
  }
};

const updateCompany = async (req, res) => {
  try {
    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.status(200).json(updatedCompany);
  } catch (error) {
    res.status(500).json({ message: "Failed to update company" });
  }
};

const deleteCompany = async (req, res) => {
  try {
    const deletedCompany = await Company.findByIdAndDelete(req.params.id);

    if (!deletedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.status(200).json({ message: "Company deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete company" });
  }
};

module.exports = {
  getCompanies,
  getCompanyById,
  addCompany,
  updateCompany,
  deleteCompany
};