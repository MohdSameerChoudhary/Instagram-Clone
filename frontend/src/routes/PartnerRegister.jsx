import React from 'react'
import '../styles/vars.css'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthSwitcher from './AuthSwitcher'

const PartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const address = e.target.address.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

      await axios.post("http://localhost:3000/api/auth/food-partner/register", {
      businessName,
      email,
      password,
      contactName,
      phone,
      address
    }, { withCredentials: true })
    .then(response => {
      console.log(response.data);
      navigate("/create-food");
    })
    .catch((error) => {
      console.error(error);
    });
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <h2 className="auth-title">Partner sign up</h2>
            <p className="auth-sub">Register your restaurant or food service</p>
          </div>
          <AuthSwitcher />
        </div>

        <form className="auth-form" aria-label="Partner register form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="businessName">Business name</label>
            <input id="businessName" name="businessName" type="text" placeholder="Acme Pizza" />
          </div>
          <div className="form-row">
            <label htmlFor="contactName">Contact name</label>
            <input id="contactName" name="contactName" type="text" placeholder="Primary contact person" />
          </div>

          <div className="form-row">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="text" placeholder="+1 555 555 5555" />
          </div>

          <div className="form-row">
            <label htmlFor="address">Address</label>
            <input id="address" name="address" type="text" placeholder="123 Main St, City" />
          </div>

          <div className="form-row">
            <label htmlFor="email">Contact email</label>
            <input id="email" name="email" type="email" placeholder="partner@example.com" />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="muted-small">Already partnered? <a href="/food-partner/login">Sign in</a></div>
            <button type="submit" className="btn btn-primary">Register</button>
          </div>

          <p className="muted-small">We'll review your application and contact you.</p>
        </form>
      </div>
    </div>
  )
}

export default PartnerRegister
