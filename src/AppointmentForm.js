import { useState } from "react";

function AppointmentForm({ patients, doctors, addAppointment }) {
  const [form, setForm] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    time: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.patientId || !form.doctorId || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    //if same name entered same id will give
    // addAppointment({
    //   id: Date.now(),
    //   ...form
    // });

    //same name different ID number
    const newAppointment = {
    id: Date.now(),
    patientId: Number(form.patientId),
  doctorId: Number(form.doctorId),
  date: form.date,
  time: form.time,
  };

  // Log full appointment object
  console.log("New Appointment Object:", newAppointment);
  addAppointment(newAppointment);
    

    setForm({ patientId: "", doctorId: "", date: "", time: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <select
        value={form.patientId}
        onChange={(e) => setForm({ ...form, patientId: e.target.value })}
      >
        <option value="">Select Patient</option>
        {patients.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      <select
        value={form.doctorId}
        onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
      >
        <option value="">Select Doctor</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <input
        type="time"
        value={form.time}
        onChange={(e) => setForm({ ...form, time: e.target.value })}
      />

      <button type="submit">Book Appointment</button>
    </form>
  );
}

export default AppointmentForm;