import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function AddStudent() {
  const [formData, setFormData] = useState({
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

  // Handle date change separately
  const handleDateChange = (date) => {
    setFormData((prev) => ({
      ...prev,
      date: date,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/add-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          date: formData.date?.toISOString().split("T")[0], // Format date as yyyy-mm-dd
        }),
      });

      const result = await res.text();
      alert(result);
      setFormData({ name: "", fname: "", email: "", date: null });
    } catch (err) {
      alert("Error adding student");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="form-group">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="form-control"
          placeholder="Name"
          required
        />
      </div>
      <div className="form-group">
        <input
          name="fname"
          value={formData.fname}
          onChange={handleChange}
          className="form-control"
          placeholder="Father's Name"
          required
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
          required
        />
      </div>
      <div className="form-group">
        <DatePicker
          selected={formData.date}
          onChange={handleDateChange}
          className="form-control"
          placeholderText="Select a date"
          dateFormat="yyyy-MM-dd"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        Add Student
      </button>
    </form>
  );
}

export default AddStudent;
