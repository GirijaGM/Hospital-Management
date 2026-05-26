import { useState } from "react";
import PatientCard from "./PatientCard";

function PatientList({ patients, deletePatient }) {
   const [search, setSearch] = useState("");
   
   // Filter logic
  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.department.toLowerCase().includes(search.toLowerCase())
  );
  return (
    
    <div className="card-wrapper">
      {filteredPatients.length === 0 && <p className="blr">No patients yet</p>}

      {filteredPatients.map(patient => (
        <PatientCard
          key={patient.id}
          patient={patient}
          deletePatient={deletePatient}
        />

        
      ))}
      {/* Search box */}
      <input
        type="text"
        placeholder= "Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
    </div>
    
  );
}

export default PatientList;