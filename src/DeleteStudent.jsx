import { useState } from "react";

function DeleteStudent() {
  let [id, setID] = useState("");

  const handleChange = (e) => {
    setID(e.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(id);

    const windowConfirmation = window.confirm(
      "Are You sure you want to delete this student info?"
    );
    if (!windowConfirmation) return;

    try {
      const res = await fetch(`http://localhost:5000/delete-student/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      alert(data.message || "Student Deleted Successfully");
      setID("");
    } catch (err) {
      alert("Error Deleting student.");
      console.error(err);
    }
  };

  return (
    <div id="deleteForm" className="hidden">
      <h2 className="text-center">Delete Student</h2>
      <form id="deleteStudentForm" className="mt-4" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            name="id"
            value={id}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter the ID"
            required
          />
        </div>
        <button type="submit" className="btn btn-danger btn-block">
          Delete Student
        </button>
      </form>
    </div>
  );
}

export default DeleteStudent;
