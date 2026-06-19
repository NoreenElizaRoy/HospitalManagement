import { useContext } from "react";
import { PatientContext } from "../context/PatientContext";
import { DoctorContext } from "../context/DoctorContext";
import { AppointmentContext } from "../context/AppointmentContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { patients } = useContext(PatientContext);
  const { doctors } = useContext(DoctorContext);
  const { appointments } = useContext(AppointmentContext);

  const today = new Date().toISOString().split("T")[0];

  const todaysAppointments = appointments.filter(
    (app) => app.date === today
  );

  return (
    <div className="dashboard">
      <h2> Dashboard</h2>
      <br/>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Patients</h3>
          <p>{patients.length}</p>
        </div>

        <div className="card">
          <h3>Total Doctors</h3>
          <p>{doctors.length}</p>
        </div>

        <div className="card">
          <h3>Today's Appointments</h3>
          <p>{todaysAppointments.length}</p>
        </div>
      </div>
    </div>
  );
}