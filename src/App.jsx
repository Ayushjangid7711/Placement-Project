import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import ContactUs from './components/ContactUs.jsx'
import StudentPortal from './components/StudentPortal.jsx'
import Navbar from './components/Navbar.jsx'
import './App.css'
import CompanyRegistration from './components/CompanyRegistration.jsx'
import Downloads from './components/Downloads.jsx'
import Footer from './components/Footer.jsx'
import AdminLogin from './components/AdminLogin.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import StudentDashboard from './components/StudentDashboard.jsx'

function App() {
  return (
    <Router>
      <Navbar/>
      {/* <Student/> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/student' element={<StudentPortal />} />

        <Route path='/companyregistration' element = {<CompanyRegistration/>}/>
        <Route path='/contactus' element = {<ContactUs/>}/>
        <Route path='/downloads' element = {<Downloads/>}/>
        <Route path ='/Login' element = {<AdminLogin/>}/>
        <Route path ='/Admin' element = {<AdminDashboard/>}/>
        <Route path = '/student-dashboard' element = {<StudentDashboard/>}/>
        
        
 
        
      </Routes>


      
      <Footer/>
      
    </Router>
    
  )
}

export default App
