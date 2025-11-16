import React from 'react' 
import '../styles/vars.css'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthSwitcher from './AuthSwitcher'


const UserRegister = () => {

    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();

        const firstName = e.target.firstName.value;
        const lastName = e.target.lastName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        await axios.post("http://localhost:3000/api/auth/user/register",{
          fullName : firstName + " " + lastName,
          email : email,
          password : password
        },{
          withCredentials: true
        }).then(response =>{
          console.log(response.data);
          navigate("/");
        });
    };
  
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <h2 className="auth-title">Create account</h2>
            <p className="auth-sub">Sign up to order food quickly</p>
          </div>
          <AuthSwitcher />
        </div>

        <form className="auth-form" aria-label="User register form" onSubmit={(e)=>{
          handleSubmit(e);
          console.log("form Submit")
          }} noValidate>
          <div className="form-row">
            <label htmlFor="firstName">First Name</label>
            <input id="firstName" name="firstName" type='text' placeholder="Jane" />
          </div>
          <div className="form-row">
            <label htmlFor="lastName">LastName</label>
            <input id="lastName" name="lastName" type="text" placeholder="Doe" />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="muted-small">Already have an account? <a href="/user/login">Sign in</a></div>
            <button type="submit" className="btn btn-primary" >Create account</button>
          </div>

          <p className="muted-small">By creating an account you agree to our terms.</p>
        </form>
      </div>
    </div>
  )
}

export default UserRegister
