import AppointmentForm from "../components/AppointmentForm";
import AppointmentList from "../components/AppointmentList";

export default function Appointments() {
  return (
    <>
      <h1>Appointments</h1>
      <br/>

      <AppointmentForm />
      <AppointmentList />
    </>
  );
}