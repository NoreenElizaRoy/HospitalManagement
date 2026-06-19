import { createContext,useState } from "react";

export const AppointmentContext=createContext();

export const AppointmentProvider=({children})=>
{
    const [appointments,setAppointment]=useState([]);

    const bookAppointment = (data) =>{
        setAppointment([...appointments,{id:Date.now(),...data}]);
    };

    const cancelAppointment =(id)=>
    {
        setAppointment(appointments.filter(a=>a.id!==id));
    };
    return (
        <AppointmentContext.Provider value={{
            appointments,
            bookAppointment,
            cancelAppointment

        }}>
            {children}
        </AppointmentContext.Provider>
    );
};