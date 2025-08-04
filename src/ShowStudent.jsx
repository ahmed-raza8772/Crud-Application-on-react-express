import { useState } from "react";

function ShowStudent() {
  const [students, setStudents] = useState([]);
  const [visible, setVisible] = useState(false);

  const fetchStudents = async () => {
    try {
      const res = await fetch("/students");
      if (!res.ok) throw new Error("Failed to fetch students");
      const data = await res.json();
      setStudents(data);
      setVisible(true);
    } catch (error) {
      alert("Error fetching students");
      console.error(error);
    }
  };
  //
  return (
    <div id="retrieveForm">
      <h2 className="text-center">Retrieve Students</h2>
      <div className="text-center mb-3">
        <button className="btn btn-success" onClick={fetchStudents}>
          Fetch Students
        </button>
      </div>
      <table
        className={`table table-bordered table-striped ${
          visible ? "" : "d-none"
        }`}
      >
        <thead className="thead-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Father's Name</th>
            <th>Email</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No students found.
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.sId}>
                <td>{student.sId}</td>
                <td>{student.sName}</td>
                <td>{student.sFName}</td>
                <td>{student.sEmail}</td>
                <td>{student.sDate}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ShowStudent;
