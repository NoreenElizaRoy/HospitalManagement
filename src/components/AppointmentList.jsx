import { useContext,useState } from "react";
import { AppointmentContext } from "../context/AppointmentContext";
import "./AppointmentList.css";

export default function AppointmentList(){
    const {appointments,cancelAppointment}=useContext(AppointmentContext);

    return (
        <div className="appointment-list">
            <h3>Appointments</h3>
            {appointments.length>0 ?( 
            <table className="appointment-table">
            <thead>
                <tr>
                    <th>Patient Name</th>
                    <th>Doctor Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {appointments.map((app)=>(
                    <tr key={app.id}>
                        <td>{app.patient}</td>
                        <td>{app.doctor}</td>
                        <td>{app.date}</td>
                        <td>{app.time}</td>
                        <td>
                            <button className="delete-btn" onClick ={()=>cancelAppointment(app.id)}>Cancel</button>
                        </td>
                    </tr>
                ))}
            </tbody>
            </table>
            ):(<p>No appointments found!!</p>)
        }
        </div>
    );
}