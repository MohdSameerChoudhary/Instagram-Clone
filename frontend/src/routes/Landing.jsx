import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/vars.css'
import '../styles/auth.css'
import AuthSwitcher from './AuthSwitcher'

const Landing = () => {
  return (
    <div className="landing-wrap">
      <div className="landing-card">
        
        <div className="hero">
          <h1>Welcome to Food-Del</h1>
          <p>Choose how you'd like to get started — order food as a customer or join as a food partner.</p>
        </div>
        <AuthSwitcher />
      </div>
    </div>
  )
}

export default Landing
