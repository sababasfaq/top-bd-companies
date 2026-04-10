function CompanyCard({ company }) {
  return (
    <div className="card">
      <img src={company.logo} alt={company.name} className="company-logo" />
      <h3>{company.name}</h3>
      <p><strong>Sector:</strong> {company.sector}</p>
      <p><strong>Headquarters:</strong> {company.headquarters}</p>
      <p><strong>Founded:</strong> {company.founded}</p>
    </div>
  );
}

export default CompanyCard;