import{useContext} from "react";
import {DoctorContext} from "../context/DoctorContext";
import "./DoctorList.css";

export default function DoctorList() {
    const {doctors,removeDoctor}=useContext(DoctorContext);

    return (
        <div className="doctor-list">
            <h2>Doctors</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Doctor Name</td>
                        <td>Specialization</td>
                        <td>Action</td>
                    </tr>
                </thead>
                <tbody>
                   {doctors.map((doc)=>(
                        <tr key={doc.id}>
                            <td>{doc.id}</td>
                            <td>{doc.name}</td>
                            <td>{doc.specialization}</td>
                            <td>
                                <button className="delete-btn" onClick={()=>removeDoctor(doc.id)}>Delete</button>
                            </td>
                        </tr>
                   ))}
                   </tbody>
                   </table> 
          
        </div>
    );
}