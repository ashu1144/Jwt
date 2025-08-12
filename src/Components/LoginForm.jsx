import React from 'react'
import "./Login.css";

const LoginForm = ({formDetails,submit}) => {
  const{form,setForm}=formDetails;
  return (
    <>
     <form onSubmit={submit}>
          <div className="form-items" id="email-container">
            <span>Email</span>
            <input
            onChange={(e)=>setForm({...form,email:e.target.value})}
            value={form.email}
            type="text" placeholder="Enter your Email" />
          </div>
          <div className="form-items">
            <span>Password</span>
            <input
            onChange={(e)=>setForm({...form,password:e.target.value})}
            value={form.password}
            type="text" placeholder="Enter your Password" />
          </div>
          <button className="btn-submit">login</button>
        </form>
    </>
  )
}

export default LoginForm