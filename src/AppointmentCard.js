function AppointmentCard({ appointment, patients, doctors, deleteAppointment }) {
  const patient = patients.find(p => p.id ===  Number(appointment.patientId));
  const doctor = doctors.find(d => d.id ===  Number(appointment.doctorId));

  return (
    <div className="card-horizontal">
      <span> {patient?.name}</span>
      <span> {doctor?.name}</span>
      <span> {appointment.date}</span>
      <span> {appointment.time}</span>

      <button className="btn btn-danger" onClick={() => deleteAppointment(appointment.id)}>
        Cancel
      </button>
    </div>
  );
}

export default AppointmentCard;