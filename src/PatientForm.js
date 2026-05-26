import { useState } from "react";

function PatientForm({ addPatient }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    department: "",
    admitDate: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.age || !form.department) {
      alert("Please fill all fields");
      return;
    }
     const newPatient = {
      id: Date.now(),
      name: form.name,
      age: Number(form.age),
      department: form.department,
      admitDate: form.admitDate,
      status: "Admitted"
    };

    // Log full patient object
  console.log(" Patients List:", newPatient);
  addPatient(newPatient);

    setForm({ name: "", age: "", department: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="center-block">
      <input
        placeholder="Patient Name"
        value={form.name}
        onChange={(e) =>{
          setForm({ ...form, name: e.target.value });
        }}
      />
  {/* //if we type from single text will show line by line in console  */}
      {/* <input
        placeholder="Patient Name"
        value={form.name}
        onChange={(e) =>{
          console.log("Patient Name:", e.target.value);
          setForm({ ...form, name: e.target.value });
        }}
      /> */}


      <input
      type="number"
        placeholder="Age"
        value={form.age}
        onChange={(e) =>
          setForm({ ...form, age: e.target.value })
        }
      />

      {/* Department Dropdown */}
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
      

      <button type="submit">Add Patient</button>
    </form>
  );
}

export default PatientForm;
