import React from 'react'
import "./Login.css";
const RegisterForm = ({formDetails, submit}) => {

  const {form, setForm} = formDetails;

  return (
    <>
     <form onSubmit={submit}>
          <div className="form-items" id="email-container">
            <span>Email</span>
            <input value={form.email} onChange={(e)=>setForm({...form, email:e.target.value })} type="text" placeholder="Enter your Email" />
          </div>
          <div className="form-items">
            <span>Password</span>
            <input
            value={form.password}
                onChange={(e)=>setForm({...form, password:e.target.value})}
            type="text" placeholder="Enter your Password" />
          </div>
          <div className="form-items">
            <span>Re-enter Password</span>
            <input value={form.re_password}  onChange={(e)=>setForm({...form, re_password:e.target.value})} type="text" placeholder="Enter your Password" />
          </div>
          <button type='submit' className="btn-submit">sign in</button>
        </form>
    </>
  )
}

export default RegisterForm