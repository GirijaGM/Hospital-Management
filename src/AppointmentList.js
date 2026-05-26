import AppointmentCard from "./AppointmentCard";

function AppointmentList({ appointments, patients, doctors, deleteAppointment }) {
  if (appointments.length === 0) return <p className="blr">No appointments booked</p>;

  return (
    <div className="card-wrapper">
      {appointments.map(a => (
        <AppointmentCard
          key={a.id}
          appointment={a}
          patients={patients}
          doctors={doctors}
          deleteAppointment={deleteAppointment}
        />
      ))}
      
    </div>
  );
}

export default AppointmentList;