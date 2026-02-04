import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import LoginSuccess from './pages/LoginSuccess'
import DoctorsPage from './pages/DoctorsPage'
import DoctorDetailsPage from './pages/DoctorDetailsPage'
import MedicinesPage from './pages/MedicinesPage'
import MedicineDetailsPage from './pages/MedicineDetailsPage'
import CartPage from './pages/CartPage'
import BloodRequestsPage from './pages/BloodRequestsPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="login/success" element={<LoginSuccess />} />
        <Route path="register" element={<RegisterPage />} />
        
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="doctors/:id" element={<DoctorDetailsPage />} />
        
        <Route path="medicines" element={<MedicinesPage />} />
        <Route path="medicines/:id" element={<MedicineDetailsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="blood-requests" element={<BloodRequestsPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  )
}

export default App
