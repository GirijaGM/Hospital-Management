function PatientCard({ patient, deletePatient }) {
  return (
    <div className="card-horizontal">
      <span><strong>{patient.name}</strong></span>
      <span> {patient.age}</span>
      <span> {patient.department}</span>
      <span> {patient.status}</span>

      <button  className="btn btn-danger" onClick={() => deletePatient(patient.id)}>
        Discharge
      </button>
    </div>
  );
}

export default PatientCard;