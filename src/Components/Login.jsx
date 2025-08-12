import React, { useState } from "react";
import "./Login.css";
import myimg from "../assets/myimg.webp";
import flag from "../assets/flags.png";
import Typewriter from "typewriter-effect";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import myimg2 from "../assets/photo2.png";
import axios from "axios";
import toast from 'react-hot-toast';

// import { useEffect } from "react";

const Login = () => {
  const [isregister, Setregister] = useState(false);
  const [users, setUsers] = useState([]);
  const [userName,SetuserName]=useState([])
  const [form, setForm] = useState({
    email: "",
    password: "",
    re_password: "",
  });

  const handelLoginPage = () => {
    Setregister((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password === form.re_password  && form.password.length>0 ) {
      try {
        console.log("im running")
        await axios.post("http://localhost:5000/users/create", form);
        SetuserName(form.email)
        toast.success(`${userName} Account created!`);
      } catch (error) {
        console.log("Login error:", error);
        toast.error("Something gone wrong");
      }
      finally {
        setForm({ email: "", password: "" ,re_password:"" });
        // setEditId(null);
        }
    } else {
        SetuserName(form.email)
        toast.error(`${userName} password dosn't match!`);
         setForm({ email: "", password: "" ,re_password:""});
         SetuserName("")
    }
  };


  const handleLoginSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post("http://localhost:5000/login", form);
    const { token, user } = response.data;

    localStorage.setItem("token", token);
    toast.success(`${user.email} You are Logged in!`);
  } catch (err) {
    console.error("Login failed:", err.response?.data || err.message);
    toast.error("invalid username password ");
  }
  finally{
    setForm({ email:"",
    password: "",
    re_password: "",})
  }
};





  return (
    <div className="login-background">
      <div className="form-container">
        <img className="flag-img" src={flag} alt="" />
        <div className="title-container">
          <div className="title-box">
            {!isregister ? (
              <h1 className="login-titile">Login</h1>
            ) : (
              <h1 className="login-titile">Sign up</h1>
            )}
            <div style={{ display: "inline-flex" }}>
              <span id="typewitting">We Bring Happiness&nbsp;</span>
              <Typewriter
                style={{ margin: 0, marginLeft: 10 }}
                options={{
                  strings: ["to Your Door"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </div>
          </div>
          <div>
            {!isregister ? (
              <img className="login-img" src={myimg} alt="" />
            ) : (
              <img className="login-img2" src={myimg2} alt="" />
            )}
          </div>
        </div>
        {!isregister ? (
          <LoginForm
          formDetails={{ form, setForm }}
            submit={handleLoginSubmit}
          ></LoginForm>
        ) : (
          <RegisterForm
            formDetails={{ form, setForm }}
            submit={handleSubmit}
          ></RegisterForm>
        )}
        {!isregister ? (
          <button className="register" onClick={handelLoginPage}>
            Register
          </button>
        ) : (
          <button className="login-btn" onClick={handelLoginPage}>
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Login;
