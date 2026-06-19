import { useContext, useState } from "react";
import { PatientContext } from "../context/PatientContext";
import "./PatientList.css";

export default function PatientList() {
  const { patients, deletePatients } = useContext(PatientContext);
  const [query, setQuery] = useState("");

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="patients-list">
      <h3>Patients List</h3>

      <input
        className="search-box"
        placeholder="Search Patients"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filteredPatients.length > 0 ? (
        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Disease</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.disease}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deletePatients(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No patients found!!</p>
      )}
    </div>
  );
}