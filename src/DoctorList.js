import { useState } from "react";
import DoctorCard from "./DoctorCard";

function DoctorList({ doctors, deleteDoctor }) {
    const [search, setSearch] = useState("");
// Filter logic
  const filteredDoctors = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.department.toLowerCase().includes(search.toLowerCase())
  );
    return (
    <div className="card-wrapper">
      {filteredDoctors.length === 0 && <p className="blr">No doctors yet</p>}

      {filteredDoctors.map(doctor => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          deleteDoctor={deleteDoctor}
        />
      ))}

      {/* Search box */}
      <input
        type="text"
        placeholder = "Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
    </div>
  );
}

export default DoctorList;