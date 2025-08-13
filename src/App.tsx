import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import UserSelector from './pages/UserSelector'
import Dashboard from './pages/Dashboard'
import Accounts from './pages/Accounts'
import Customers from './pages/Customers'
import CustomerGroups from './pages/CustomerGroups'
import Agents from './pages/Agents'
import AccountDetail from './pages/AccountDetail'
import Layout from './components/Layout'
import PrivateRoute from './components/PrivateRoute'

function AppRoutes() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <UserSelector /> : <Navigate to="/dashboard" />} />
      
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/accounts/:id" element={<AccountDetail />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customer-groups" element={<CustomerGroups />} />
          <Route path="/agents" element={<Agents />} />
        </Route>
      </Route>
      
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App