import { useState } from "react";

function DoctorForm({ addDoctor }) {
  const [form, setForm] = useState({
    name: "",
    department: "",
    experience: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    // addDoctor({
    //   id: Date.now(),
    //   ...form,
    //   status: "Available"
    // });
    const newDoctor = {
    id: Date.now(),
    ...form,
    status: "Available"
  };
// Log full doctor object
  console.log(" Doctors List:", newDoctor);
  addDoctor(newDoctor);
    setForm({ name: "", department: "", experience: "" });
  }

  return (
    <form onSubmit={handleSubmit}>
    
      <input
        placeholder="Doctor Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select
        value={form.department}
        onChange={(e) =>
          setForm({ ...form, department: e.target.value })
        }
      >
        <option value="">Select Department</option>
        <option value="Cardiology">Cardiology</option>
        <option value="Neurology">Neurology</option>
        <option value="Orthopedics">Orthopedics</option>
        <option value="Pediatrics">Pediatrics</option>
      </select>

      <input
        placeholder="Experience (years)"
        value={form.experience}
        onChange={(e) => setForm({ ...form, experience: e.target.value })}
      />

      <button type="submit">Add Doctor</button>
    </form>
  );
}

export default DoctorForm;