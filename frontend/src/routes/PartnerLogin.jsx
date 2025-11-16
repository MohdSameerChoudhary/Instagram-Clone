import React from 'react'
import '../styles/vars.css'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthSwitcher from './AuthSwitcher'

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

     await axios.post("http://localhost:3000/api/auth/food-partner/login", {
      email,
      password
    }, { withCredentials: true }).
    then(response => {
      console.log(response.data);
      navigate("/create-food");
    });
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <h2 className="auth-title">Partner sign in</h2>
            <p className="auth-sub">Access your partner dashboard</p>
          </div>
          <AuthSwitcher />
        </div>

        <form className="auth-form" aria-label="Partner login form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="partner@example.com" />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="muted-small"><a href="/food-partner/register">Create partner account</a></div>
            <button type="submit" className="btn btn-primary">Sign in</button>
          </div>

          <p className="muted-small">Need help? <a href="#">Contact support</a></p>
        </form>
      </div>
    </div>
  )
}

export default PartnerLogin
