import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/vars.css'
import '../styles/auth.css'

const AuthSwitcher = () => {
  const location = useLocation()
  const isPartner = location.pathname.startsWith('/food-partner')

  return (
    <div className="auth-switcher" aria-hidden={false}>
      <Link to="/user/register" className={`switch-link ${!isPartner ? 'active' : ''}`}>User</Link>
      <span className="divider" aria-hidden>•</span>
      <Link to="/food-partner/register" className={`switch-link ${isPartner ? 'active' : ''}`}>Partner</Link>
    </div>
  )
}

export default AuthSwitcher
