import { useEffect, useState } from "react";

function CompanyForm({ onSubmit, editingCompany, clearEdit }) {
  const [formData, setFormData] = useState({
    name: "",
    sector: "",
    logo: "",
    headquarters: "",
    founded: ""
  });

  useEffect(() => {
    if (editingCompany) {
      setFormData({
        name: editingCompany.name || "",
        sector: editingCompany.sector || "",
        logo: editingCompany.logo || "",
        headquarters: editingCompany.headquarters || "",
        founded: editingCompany.founded || ""
      });
    }
  }, [editingCompany]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    if (!editingCompany) {
      setFormData({
        name: "",
        sector: "",
        logo: "",
        headquarters: "",
        founded: ""
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{editingCompany ? "Edit Company" : "Add Company"}</h2>

      <input type="text" name="name" placeholder="Company Name" value={formData.name} onChange={handleChange} required />
      <input type="text" name="sector" placeholder="Sector" value={formData.sector} onChange={handleChange} required />
      <input type="text" name="logo" placeholder="Logo URL" value={formData.logo} onChange={handleChange} required />
      <input type="text" name="headquarters" placeholder="Headquarters" value={formData.headquarters} onChange={handleChange} required />
      <input type="number" name="founded" placeholder="Founded Year" value={formData.founded} onChange={handleChange} required />

      <button type="submit">
        {editingCompany ? "Update Company" : "Add Company"}
      </button>

      {editingCompany && (
        <button type="button" onClick={clearEdit} className="cancel-btn">
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default CompanyForm;