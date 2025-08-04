import { useState } from "react";
import AddStudent from "./AddStudent";
import UpdateStudent from "./UpdateStudent";
import ShowStudent from "./ShowStudent";
import DeleteStudent from "./DeleteStudent";

export default function StudentManager() {
  const [visibleForm, setVisibleForm] = useState(null);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Student Management System</h1>

      <div className="text-center mb-4">
        <button
          className="btn btn-primary mr-2"
          onClick={() => setVisibleForm("add")}
        >
          Add Student
        </button>
        <button
          className="btn btn-secondary mr-2"
          onClick={() => setVisibleForm("update")}
        >
          Update Student
        </button>
        <button
          className="btn btn-success mr-2"
          onClick={() => setVisibleForm("retrieve")}
        >
          Retrieve Students
        </button>
        <button
          className="btn btn-danger"
          onClick={() => setVisibleForm("delete")}
        >
          Delete Student
        </button>
      </div>

      {/* Add Student */}
      {visibleForm === "add" && (
        <div>
          <AddStudent />
        </div>
      )}

      {/* Update Student */}
      {visibleForm === "update" && (
        <div>
          <UpdateStudent />
        </div>
      )}

      {/* Retrieve Students */}
      {visibleForm === "retrieve" && (
        <div>
          <ShowStudent />
        </div>
      )}

      {/* Delete Student */}
      {visibleForm === "delete" && (
        <div>
          <DeleteStudent />
        </div>
      )}
    </div>
  );
}
