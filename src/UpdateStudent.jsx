import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function UpdateStudent() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    fname: "",
    email: "",
    date: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = (date) => {
    setFormData((prev) => ({
      ...prev,
      date,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { id, name, fname, email, date } = formData;
    if (!id) {
      alert("Student ID is required.");
      return;
    }

    // FIXED: initialize as object
    const updatedFields = {};

    if (name) updatedFields.name = name;
    if (fname) updatedFields.fname = fname;
    if (email) updatedFields.email = email;
    if (date) updatedFields.date = date.toISOString().split("T")[0]; // format: yyyy-mm-dd

    if (Object.keys(updatedFields).length === 0) {
      alert("Please fill at least one field to update.");
      return;
    }

    try {
      const res = await fetch(`/update-student/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });

      // Server should respond with res.json({ message: "..." })
      const data = await res.json();
      alert(data.message || "Student updated successfully!");

      // Clear the form
      setFormData({
        id: "",
        name: "",
        fname: "",
        email: "",
        date: null,
      });
    } catch (error) {
      alert("Error updating student.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="form-group">
        <input
          name="id"
          className="form-control"
          value={formData.id}
          onChange={handleChange}
          placeholder="Student ID"
          required
        />
      </div>

      <div className="form-group">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="form-control"
          placeholder="Name"
        />
      </div>

      <div className="form-group">
        <input
          name="fname"
          value={formData.fname}
          onChange={handleChange}
          className="form-control"
          placeholder="Father's Name"
        />
      </div>

      <div className="form-group">
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          className="form-control"
          placeholder="Email"
        />
      </div>

      <div className="form-group">
        <DatePicker
          selected={formData.date}
          onChange={handleDateChange}
          className="form-control"
          placeholderText="Select a date"
          dateFormat="yyyy-MM-dd"
        />
      </div>

      <button type="submit" className="btn btn-secondary btn-block">
        Update Student
      </button>
    </form>
  );
}

export default UpdateStudent;
