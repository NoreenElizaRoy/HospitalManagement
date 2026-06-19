import {useContext }from "react";
import { PatientContext } from "../context/PatientContext";
import { DoctorContext } from "../context/DoctorContext";
import { AppointmentContext } from "../context/AppointmentContext";
import "./Header.css";
import {Link} from "react-router-dom";
export default function Header()
{
 const {patients}=useContext(PatientContext);
 const {doctors}=useContext(DoctorContext);
 const {appointments}=useContext(AppointmentContext);

 const isLoggedIn=localStorage.getItem("isLoggedIn");

 const handleLogout = () =>{
    localStorage.removeItem("isLoggedIn");
 }

 return (
    <div className="header">
        <h1>CureConnect</h1>
        {isLoggedIn ? (
             <button className="login-btn" onClick={handleLogout}>Logout</button>
        ):(
        <Link to="/login">
        <button className="login-btn" >Login</button>
        </Link>)}
        
    </div>
 );
}