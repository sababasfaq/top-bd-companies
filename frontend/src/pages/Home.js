import { useEffect, useState } from "react";
import API from "../services/api";
import CompanyCard from "../components/CompanyCard";

function Home() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/companies?search=${search}&sector=${sector}`);
      setCompanies(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [search, sector]);

  return (
    <div>
      <h1>Top Bangladeshi Companies</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by company name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Filter by sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : companies.length === 0 ? (
        <p>No companies found.</p>
      ) : (
        <div className="grid">
          {companies.map((company) => (
            <CompanyCard key={company._id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;