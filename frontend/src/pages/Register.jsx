import { useState } from "react";
import api from "../services/api";
import "../css/Register.css";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "accounts/register/",
        formData
      );

      console.log(response.data);

      alert("Registration Successful");

      setFormData({
        username: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.log(error.response?.data);

      if (error.response?.data?.username) {
        alert(error.response.data.username[0]);
      } else if (error.response?.data?.email) {
        alert(error.response.data.email[0]);
      } else {
        alert("Registration Failed");
      }
    }
  };

  return (
    <div className="register-container">
      <form
        className="register-form"
        onSubmit={handleSubmit}
      >
        <h2>Create Account</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;