import { Route, Routes } from 'react-router-dom'
import './App.css'
import UserDashboardPage from './Pages/UserDashboardPage.jsx'
import AdminDashboardPage from './Pages/AdminDashboardPage.jsx'
import LandingPage from './Pages/LandingPage.jsx' 
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import ViolationsPage from './Pages/ViolationsPage.jsx'

function App() {

  return (
    <div className="parentMost">
      <Routes>
        <Route path='/' element={ <LandingPage /> } />
        <Route path='/login' element={ <LoginPage /> } />
        <Route path='/register' element={ <RegisterPage /> } />
        <Route path='/user-dashboard' element={ <UserDashboardPage /> } />
        <Route path='/admin-dashboard' element={ <AdminDashboardPage /> } />
        <Route path='/violations' element={ <ViolationsPage /> } />
      </Routes>
    </div>
  )
}

export default App
