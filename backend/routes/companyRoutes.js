const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getCompanies,
  getCompanyById,
  addCompany,
  updateCompany,
  deleteCompany
} = require("../controllers/companyController");

router.get("/", getCompanies);
router.get("/:id", getCompanyById);

router.post("/", protect, addCompany);
router.put("/:id", protect, updateCompany);
router.delete("/:id", protect, deleteCompany);

module.exports = router;