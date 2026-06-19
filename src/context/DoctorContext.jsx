import { createContext,useContext,useState } from "react";

export const DoctorContext=createContext();

export const DoctorProvider =({children})=>
{
    const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Smith", specialization: "Cardiology" },
    { id: 2, name: "Dr. Wilson", specialization: "Neurology" },
    { id: 3, name: "Dr. Brown", specialization: "Orthopedics" },
    { id: 4, name: "Dr. Taylor", specialization: "Dermatology" }
    ]);

    const addDoctor = (doctor) =>{
        setDoctors([...doctors,{id:Date.now(),...doctor}]);
    };

    const removeDoctor = (id) =>
    {
        setDoctors(doctors.filter(d=>d.id!==id));
    }

    return (
        <DoctorContext.Provider value={{
            doctors,
            addDoctor,
            removeDoctor
        }}>
            {children}
        </DoctorContext.Provider>
    );

};