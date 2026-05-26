function Dashboard({ patients, doctors, appointments }) {
  return (
    <div className="d-flex justify-content-between mb-4">
      <div className="card text-center flex-fill mx-2 bg-primary text-white">
        <div className="card-body">
          <h5 className="card-title">Total Patients</h5>
          <p className="card-text fs-3">{patients.length}</p>
        </div>
      </div>

      <div className="card text-center flex-fill mx-2 bg-success text-white">
        <div className="card-body">
          <h5 className="card-title">Total Doctors</h5>
          <p className="card-text fs-3">{doctors.length}</p>
        </div>
      </div>

      <div className="card text-center flex-fill mx-2 bg-warning text-dark">
        <div className="card-body">
          <h5 className="card-title">Total Appointments</h5>
          <p className="card-text fs-3">{appointments.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;