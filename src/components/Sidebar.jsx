import {Link} from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar()
{
    return (
        <div className="sidebar">
            <Link to ="/">Home</Link>
            <Link to="/patients">Patients</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/appointments">Appointments</Link>
        </div>
    )
}