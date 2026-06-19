import AddPatients from "../components/AddPatients";
import PatientList from "../components/PatientList";

export default function Patients() {
  return (
    <>
      <h1>Patients</h1>
      <br/>

      <AddPatients />
      <PatientList />
    </>
  );
}