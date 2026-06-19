import { createContext,useState} from "react";

export const PatientContext=createContext();

export const PatientProvider =({ children}) => 
{
    const [patients,setPatients]=useState([]);

    const addPatients =(patient) =>{
        setPatients([...patients,{id:Date.now(),...patient}]);
    };

    const deletePatients = (id)=>
    {
        setPatients(patients.filter(p=>p.id!==id));
    };

    const searchPatients= (query)=>
    {
        return patients.filter(p=>p.name.toLowerCase().includes(query.toLowerCase()));
    };
    const updatePatient = (id,updateData)=>
    {
        setPatients(patients.map(p=>(p.id===id?{...p,...updateData}:p)));
    }
    return(
        <PatientContext.Provider value={{
            patients,
            addPatients,
            deletePatients,
            searchPatients,
            updatePatient
        }}>
            {children}
        </PatientContext.Provider>
    );
};