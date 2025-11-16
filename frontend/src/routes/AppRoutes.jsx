import React from 'react'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserRegister from './UserRegister'
import UserLogin from './UserLogin'
import PartnerRegister from './PartnerRegister'
import PartnerLogin from './PartnerLogin'
import Landing from './Landing'
import Home from '../general/home';
import CreateFoodPartner from '../food-partner/CreateFoodPartner';
import Profile from '../food-partner/profile';
import Saved from '../general/Saved';


const AppRoutes = () => {
  return (
    <div>
        <Router>
      <Routes>
        <Route path="/landing" element={<Landing />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/create-food" element={<CreateFoodPartner />} />
        <Route path="/food-partner/:id" element={<Profile />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
        </Router>
    </div>
  )
}

export default AppRoutes