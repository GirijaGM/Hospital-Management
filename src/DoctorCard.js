function DoctorCard({ doctor, deleteDoctor }) {
  return (
    <div className="card-horizontal">
      <span><strong>{doctor.name}</strong></span>
      <span> {doctor.department}</span>
      <span> {doctor.experience} yrs</span>
      <span> {doctor.status}</span>

      <button className="btn btn-danger" onClick={() => deleteDoctor(doctor.id)}>
        Remove
      </button>
    </div>
  );
}

export default DoctorCard;