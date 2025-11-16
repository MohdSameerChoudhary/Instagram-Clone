import React from 'react'
import '../styles/vars.css'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import AuthSwitcher from './AuthSwitcher'

const UserLogin = () => {
      const navigate = useNavigate();
      const handlerSubmit = async (e) =>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        await axios.post("http://localhost:3000/api/auth/user/login",{
          email,
          password
        },{ withCredentials: true }).
        then(response =>{
          console.log(response.data);
          navigate("/");
        });
      };




  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <h2 className="auth-title">Welcome back</h2>
            <p className="auth-sub">Sign in to continue ordering</p>
          </div>
          <AuthSwitcher />
        </div>

        <form className="auth-form" aria-label="User login form" onSubmit={handlerSubmit}>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="muted-small"><a href="/user/register">Create account</a></div>
            <button type="submit" className="btn btn-primary">Sign in</button>
          </div>

          <p className="muted-small">Forgot your password? <a href="#">Reset</a></p>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
