import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import API from "../../services/api";

import "./index.css";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (token) {

      navigate("/dashboard");

    }

  }, [navigate]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const response =
          await API.post(
            "/auth/login",
            formData
          );

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(
            response.data.user
          )
        );

        alert(
          "Login Successful"
        );

        navigate("/dashboard");

      } catch (error) {

        console.log(error);

        alert(
          error.response.data.message
        );

      }

  };

  return (

    <div className="login-container">

      <h1>Login</h1>

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );

}

export default Login;