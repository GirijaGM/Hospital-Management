import { useState } from "react";

function UpdatePanel({
  patients,
  setPatients,
  doctors,
  setDoctors,
  appointments,
  setAppointments
}) {
  const [editingId, setEditingId] = useState(null);
  const [editedData, setEditedData] = useState({});

  // Start Editing
  function handleEdit(item) {
    setEditingId(item.id);
    setEditedData(item);
  }

  // Save Changes
  function handleSave(type) {
    if (type === "patient") {
      setPatients(
        patients.map(p =>
          p.id === editingId ? editedData : p
        )
      );
    }

    setEditingId(null);
  }

  return (
    <div className="update-panel">
      <h2>Update Patients</h2>

      <table className="edit-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
            <th>Admit Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>
                {editingId === p.id ? (
                  <input
                    value={editedData.name}
                    onChange={e =>
                      setEditedData({
                        ...editedData,
                        name: e.target.value
                      })
                    }
                  />
                ) : (
                  p.name
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={editedData.age}
                    onChange={e =>
                      setEditedData({
                        ...editedData,
                        age: e.target.value
                      })
                    }
                  />
                ) : (
                  p.age
                )}
              </td>

              <td>{p.department}</td>
              <td>{p.admitDate}</td>

              <td>
                {editingId === p.id ? (
                  <button
                    onClick={() => handleSave("patient")}
                  >
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UpdatePanel;