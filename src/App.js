import './App.css';
import { useEffect } from "react";
import { useState } from "react";
import PatientForm from "./PatientForm";
import PatientList from "./PatientList";
import DoctorForm from "./DoctorForm";
import DoctorList from "./DoctorList";
import AppointmentForm from "./AppointmentForm";
import AppointmentList from "./AppointmentList";
import Dashboard from "./Dashboard";
import UpdateModal from "./Updatemodal";


function App() {
  const [patients, setPatients] = useState(() => {
  return JSON.parse(localStorage.getItem("patients")) || [];
});
  const [doctors, setDoctors] = useState(() => {
  return JSON.parse(localStorage.getItem("doctors")) || [];
});
  const [appointments, setAppointments] = useState(() => {
  return JSON.parse(localStorage.getItem("appointments")) || [];
  });


  useEffect(() => {
//page refresh data will show permanent
  localStorage.setItem(
    "patients",
    JSON.stringify(patients)
  );
  localStorage.setItem(
    "doctors",
    JSON.stringify(doctors)
  );
localStorage.setItem(
    "appointments",
    JSON.stringify(appointments)
  );


  //to show consolelog also what we havwe entered in UI
  console.clear();

  console.log("Hospital Summary");
  console.log("Total Patients:", patients.length);
  console.log("Total Doctors:", doctors.length);
  console.log("Total Appointments:", appointments.length);

  console.log("Patients List:", patients);
  console.log(" Doctors List:", doctors);
  console.log("Appointments List:", appointments);

}, [patients, doctors, appointments]);



    // Patients
  const addPatient = (p) => setPatients([...patients, p]);
  const deletePatient = (id) => {
  const deletedPatient = patients.find(p => p.id === id);

  console.log("Deleted Patient:", deletedPatient);

  setPatients(patients.filter(p => p.id !== id));
};

  // Doctors
  const addDoctor = (d) => setDoctors([...doctors, d]);
  const deleteDoctor = (id) => {
  const deletedDoctor = doctors.find(d => d.id === id);

  console.log("Deleted Doctor:", deletedDoctor);

  setDoctors(doctors.filter(d => d.id !== id));
};
  // Appointments
  const addAppointment = (a) => setAppointments([...appointments, a]);
  const deleteAppointment = (id) =>
    {
  const deletedAppointment = appointments.find(a => a.id === id);

  console.log("Deleted Appointment:", deletedAppointment);

  setAppointments(appointments.filter(a => a.id !== id));
};



  return (
     <>
      {/* Heading OUTSIDE the box */}
      <h1 className="main-heading">Hospital Management</h1>

        {/*containing Patients → Appointments */}
        <div className="layout-box">
        <h2>Patients</h2>
        <PatientForm addPatient={addPatient} />
        <PatientList
          patients={patients}
          deletePatient={deletePatient}
        />

        <h2>Doctors</h2>
        <DoctorForm addDoctor={addDoctor} />
        <DoctorList
          doctors={doctors}
          deleteDoctor={deleteDoctor}
        />

        <h2>Appointments</h2>
        <AppointmentForm
          patients={patients}
          doctors={doctors}
          addAppointment={addAppointment}
        />
        <AppointmentList
          appointments={appointments}
          patients={patients}
          doctors={doctors}
          deleteAppointment={deleteAppointment}
        />

        <Dashboard
          patients={patients}
          doctors={doctors}
          appointments={appointments}
        />

        {/* <button
  onClick={() => setShowUpdatePanel(!showUpdatePanel)}
  className={
    showUpdatePanel ? "update-btn danger-btn" : "update-btn"
  }
>
  {showUpdatePanel ? "Close Update" : "Update Data"}
</button> */}



<UpdateModal
  patients={patients}
  setPatients={setPatients}
  doctors={doctors}
  setDoctors={setDoctors}
  appointments={appointments}
  setAppointments={setAppointments}
/>



{/* {showUpdatePanel && (
  <div className="modal-overlay">
    <div className="modal-content">

      <UpdatePanel
        patients={patients}
        setPatients={setPatients}
        doctors={doctors}
        setDoctors={setDoctors}
        appointments={appointments}
        setAppointments={setAppointments}
      />

      <button
        className="danger-btn"
        onClick={() => setShowUpdatePanel(false)}
      >
        Close
      </button>

    </div>
  </div>
)} */}
      </div>
    </>
  );
}

export default App;
