import { useEffect, useState } from "react";
import API from "../services/api";
import CompanyForm from "../components/CompanyForm";

function AdminDashboard() {
  const [companies, setCompanies] = useState([]);
  const [editingCompany, setEditingCompany] = useState(null);

  const fetchCompanies = async () => {
    try {
      const res = await API.get("/companies");
      setCompanies(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const addCompany = async (formData) => {
    try {
      await API.post("/companies", formData);
      fetchCompanies();
    } catch (error) {
      console.log(error);
      alert("Failed to add company");
    }
  };

  const updateCompany = async (formData) => {
    try {
      await API.put(`/companies/${editingCompany._id}`, formData);
      setEditingCompany(null);
      fetchCompanies();
    } catch (error) {
      console.log(error);
      alert("Failed to update company");
    }
  };

  const deleteCompany = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/companies/${id}`);
      fetchCompanies();
    } catch (error) {
      console.log(error);
      alert("Failed to delete company");
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <CompanyForm
        onSubmit={editingCompany ? updateCompany : addCompany}
        editingCompany={editingCompany}
        clearEdit={() => setEditingCompany(null)}
      />

      <h2>All Companies</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Sector</th>
            <th>HQ</th>
            <th>Founded</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company._id}>
              <td>{company.name}</td>
              <td>{company.sector}</td>
              <td>{company.headquarters}</td>
              <td>{company.founded}</td>
              <td>
                <button className="edit-btn" onClick={() => setEditingCompany(company)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteCompany(company._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;