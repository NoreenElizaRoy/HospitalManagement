import {useContext,useState} from "react";
import { AppointmentContext } from "../context/AppointmentContext";
import { DoctorContext } from "../context/DoctorContext";
import { PatientContext } from "../context/PatientContext";
import { use } from "react";
import "./AppointmentForm.css";

export default function AppointmentForm(){
    const {bookAppointment}=useContext(AppointmentContext);
    const {patients}=useContext(PatientContext);
    const {doctors}=useContext(DoctorContext);

    const [form,setForm]=useState({
        patient:"",
        doctor:"",
        date:"",
        time:""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        bookAppointment(form);
        setForm({patient:"",doctor:"",date:"",time:""});
    };

    return (
        <form onSubmit={handleSubmit} className="appointment-form">
            <h3>Book Your Appointment</h3>
            <div className="form-row">
            <label>Patient Name</label>
            <select value={form.name}onChange={e=>setForm ({...form,patient:e.target.value})}>

                <option>Select Patient</option>
                {patients.map(p=>(
                    <option key={p.id}>{p.name}</option>
                ))}
            </select>
            </div>
            <div className="form-row">
            <label>Doctor's Name</label>
            <select value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})}>
                <option>Selecct Doctor</option>
                {doctors.map(d=>(<option key={d.id}>{d.name}</option>))}
            </select>
            </div>
            <div className="form-row">
            <label>Date</label>
            <input type="date" value={form.date}
            onChange={e=>setForm ({...form,date:e.target.value})}/>
            </div>
            <div className="form-row">
            <label>Time</label>
            <input type="time" value={form.time}
            onChange={e=>setForm ({...form,time:e.target.value})}/>
            </div>

            <button>Book Appointment</button>
        </form>
    )
}