import {useContext,useState} from "react";
import { PatientContext } from "../context/PatientContext";
import "./AddPatients.css"

export default function AddPatients()
{
    const {addPatients}=useContext(PatientContext);

    const [form,setform ]=useState({
        name:"",
        age:"",
        disease:""
    });

    const [errors,setErrors]=useState({});

    const validate =() =>{
        let newErrors ={};

        if(!form.name.trim()){
            newErrors.name="Name is required";
        }

        if(!form.age){
            newErrors.age="Age is required";
        }

        if(!form.disease){
            newErrors.disease="Disease is required";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit =(e)=>{
        e.preventDefault();
        if(!validate()) return ;
        addPatients(form);
        setform({name:"",age:"",disease:""});
        setErrors({});
    };

    return (

        <form className="add-patient-form"onSubmit={handleSubmit}>
            <h3>Add Patient</h3>
            <div className="form-row">
            <label>Name </label><input placeholder="Name" value={form.name} onChange={(e=>setform({...form,name:e.target.value}))}/>
             {errors.name && (
            <span className="error">{errors.name}</span>
            )}
           </div>

            <div className="form-row">
            <label>Age </label><input type="number" placeholder="Age" value={form.age} onChange={(e=>setform({...form,age:e.target.value}))}/>
            {errors.age && (
            <span className="error">{errors.age}</span>
            )}
            </div>

            <div className="form-row">
            <label>Disease </label><input placeholder="Disease" value={form.disease} onChange={(e=>setform({...form,disease:e.target.value}))}/>
            {errors.disease && (
            <span className="error">{errors.disease}</span>
            )}
            </div>

            <button>Add Patient</button>


        </form>
    );
}