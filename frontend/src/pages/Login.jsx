import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../css/Login.css";

function Login() {
const navigate = useNavigate();

const [formData, setFormData] = useState({
username: "",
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
    "accounts/login/",
    formData
  );

  console.log("Login Response:");
  console.log(response.data);

  localStorage.setItem(
    "access",
    response.data.access
  );

  localStorage.setItem(
    "refresh",
    response.data.refresh
  );

  console.log(
    "Saved Access Token:",
    localStorage.getItem("access")
  );

  alert("Login Successful");

  navigate("/dashboard");
} catch (error) {
  console.log(error);

  if (error.response) {
    console.log(error.response.data);
  }

  alert("Invalid Credentials");
}


};

return ( <div className="login-container"> <form
     className="login-form"
     onSubmit={handleSubmit}
   > <h2>🔐 Login</h2>


    <input
      type="text"
      name="username"
      placeholder="Username"
      value={formData.username}
      onChange={handleChange}
      required
    />

    <input
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={handleChange}
      required
    />

    <button type="submit">
      Login
    </button>
  </form>
</div>


);
}

export default Login;
