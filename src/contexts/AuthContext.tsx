import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { CurrentUser } from '../types'
import { dataService } from '../services/dataService'

interface AuthContextType {
  currentUser: CurrentUser | null
  login: (user: CurrentUser) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null)

  useEffect(() => {
    const user = dataService.getCurrentUser()
    if (user) {
      setCurrentUser(user)
    }
  }, [])

  const login = (user: CurrentUser) => {
    dataService.setCurrentUser(user)
    setCurrentUser(user)
  }

  const logout = () => {
    dataService.clearCurrentUser()
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        logout,
        isAuthenticated: !!currentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}