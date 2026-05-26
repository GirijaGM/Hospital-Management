import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function UpdateModal({ patients, setPatients, doctors, setDoctors,
  appointments, setAppointments}) {
  const [show, setShow] = useState(false);
const [selectedPatient, setSelectedPatient] = useState(null);
const [selectedDoctor, setSelectedDoctor] = useState(null);
const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [mode, setMode] = useState("patients");

  const handleClose = () => {
    setShow(false);
    setSelectedPatient(null);
    setSelectedDoctor(null);
  setSelectedAppointment(null);
  };

  const handleShow = () => setShow(true);

  return (
    <>
      {/* Update Button */}
      <Button
        onClick={handleShow}
        className="px-3 py-1 text-sm text-purple-600 font-semibold"
      >
        Update Data
      </Button>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} backdrop="static" size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Patients</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="d-flex justify-content-around mb-3">
  <Button
    variant={mode === "patients" ? "primary" : "outline-primary"}
    onClick={() => setMode("patients")}
  >
    Edit Patients
  </Button>

  <Button
    variant={mode === "doctors" ? "success" : "outline-success"}
    onClick={() => setMode("doctors")}
  >
    Edit Doctors
  </Button>

  <Button
    variant={mode === "appointments" ? "warning" : "outline-warning"}
    onClick={() => setMode("appointments")}
  >
    Edit Appointments
  </Button>
</div>

{/* For Patient */}
{mode === "patients" && (
  <>
    {patients.map((p) => (
      <div key={p.id} className="d-flex justify-content-between mb-2 border p-2 rounded">
        <span>{p.name}</span>
        <Button size="sm" onClick={() => setSelectedPatient(p)}>
          Edit
        </Button>
      </div>
    ))}

    {selectedPatient && (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPatients(
            patients.map((p) =>
              p.id === selectedPatient.id ? selectedPatient : p
            )
          );
          setSelectedPatient(null);
        }}
      >
        <input
          className="form-control mb-2"
          value={selectedPatient.name}
          onChange={(e) =>
            setSelectedPatient({
              ...selectedPatient,
              name: e.target.value,
            })
          }
        />

        <input
          className="form-control mb-2"
          value={selectedPatient.age}
          onChange={(e) =>
            setSelectedPatient({
              ...selectedPatient,
              age: e.target.value,
            })
          }
        />

        <select
          className="form-control mb-2"
          value={selectedPatient.department || ""}
          onChange={(e) =>
            setSelectedPatient({
              ...selectedPatient,
              department: e.target.value,
            })
          }
        >
          <option value="">Select Department</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Neurology">Neurology</option>
          <option value="Orthopedics">Orthopedics</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>

        <Button type="submit" variant="success">
          Save
        </Button>
      </form>
    )}
  </>
)}

{/* For Doctors */}
{mode === "doctors" && (
  <>
    {doctors.map((d) => (
      <div key={d.id} className="d-flex justify-content-between mb-2 border p-2 rounded">
        <span>{d.name}</span>
        <Button size="sm" onClick={() => setSelectedDoctor(d)}>
          Edit
        </Button>
      </div>
    ))}

    {selectedDoctor && (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setDoctors(
            doctors.map((d) =>
              d.id === selectedDoctor.id ? selectedDoctor : d
            )
          );
          setSelectedDoctor(null);
        }}
      >
        <input
          className="form-control mb-2"
          placeholder="Doctor Name"
          value={selectedDoctor.name}
          onChange={(e) =>
            setSelectedDoctor({
              ...selectedDoctor,
              name: e.target.value,
            })
          }
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Experience"
          value={selectedDoctor.experience || ""}
          onChange={(e) =>
            setSelectedDoctor({
              ...selectedDoctor,
              experience: e.target.value,
            })
          }
        />

        <select
          className="form-control mb-2"
          value={selectedDoctor.department || ""}
          onChange={(e) =>
            setSelectedDoctor({
              ...selectedDoctor,
              department: e.target.value,
            })
          }
        >
          <option value="">Select Department</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Neurology">Neurology</option>
          <option value="Orthopedics">Orthopedics</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>

        <Button type="submit" variant="success">
          Save
        </Button>
      </form>
    )}
  </>
)}

      
{/* For Appointments */}
{mode === "appointments" && (
  <>
  {appointments.map((a) => (
       <div key={a.id} className="d-flex justify-content-between mb-2 border p-2 rounded">
        <span>{patients.find(p => p.id === a.patientId)?.name}</span>
        <Button onClick={() => setSelectedAppointment(a)}>
          Edit
        </Button>
      </div>
    ))}

{selectedAppointment && (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setAppointments(
            appointments.map((a) =>
              a.id === selectedAppointment.id
                ? selectedAppointment
                : a
            )
          );
          handleClose();
        }}
      >
        {/* Patient */}
        <select
          value={selectedAppointment.patientId}
          onChange={(e) =>
            setSelectedAppointment({
              ...selectedAppointment,
              patientId: e.target.value,
            })
          }
        >
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Doctor */}
        <select
          value={selectedAppointment.doctorId}
          onChange={(e) =>
            setSelectedAppointment({
              ...selectedAppointment,
              doctorId: e.target.value,
            })
          }
        >
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Date */}
        <input
          type="date"
          value={selectedAppointment.date}
          onChange={(e) =>
            setSelectedAppointment({
              ...selectedAppointment,
              date: e.target.value,
            })
          }
        />

        {/* Time */}
        <input
          type="time"
          value={selectedAppointment.time}
          onChange={(e) =>
            setSelectedAppointment({
              ...selectedAppointment,
              time: e.target.value,
            })
          }
        />

        <Button type="submit">Save</Button>
      </form>
    )}
  </>
)}

          
        </Modal.Body>
      </Modal>
    </>
  );
}
export default UpdateModal;