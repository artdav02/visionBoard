import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface User {
  id: string
  name: string
  email: string
  password: string
  createdAt: string
}

export interface Order {
  id: string
  userId: string
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    image?: string
  }>
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
  shippingAddress?: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    zipCode: string
    country: string
  }
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'userId' | 'createdAt'>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders')
    return saved ? JSON.parse(saved) : []
  })

  // Initialize with test user if no users exist, or update existing test user
  useEffect(() => {
    const users = localStorage.getItem('users')
    if (!users) {
      const testUser: User = {
        id: 'test-user-1',
        name: 'Test User',
        email: 'test@gmail.com',
        password: 'test',
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('users', JSON.stringify([testUser]))
    } else {
      // Update existing test user if it has old email format
      const usersList: User[] = JSON.parse(users)
      const testUserIndex = usersList.findIndex((u) => u.id === 'test-user-1' || u.email === 'test')
      if (testUserIndex !== -1) {
        // Update existing test user
        usersList[testUserIndex] = {
          ...usersList[testUserIndex],
          email: 'test@gmail.com',
          password: 'test',
          name: usersList[testUserIndex].name || 'Test User'
        }
        localStorage.setItem('users', JSON.stringify(usersList))
      } else {
        // Add test user if it doesn't exist
        const testUser: User = {
          id: 'test-user-1',
          name: 'Test User',
          email: 'test@gmail.com',
          password: 'test',
          createdAt: new Date().toISOString()
        }
        usersList.push(testUser)
        localStorage.setItem('users', JSON.stringify(usersList))
      }
    }
  }, [])

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = localStorage.getItem('users')
    if (!users) return false

    const usersList: User[] = JSON.parse(users)
    // Trim email and make comparison case-insensitive
    const trimmedEmail = email.trim().toLowerCase()
    const foundUser = usersList.find(
      (u) => u.email.trim().toLowerCase() === trimmedEmail && u.password === password
    )

    if (foundUser) {
      setUser(foundUser)
      return true
    }
    return false
  }

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    const users = localStorage.getItem('users')
    const usersList: User[] = users ? JSON.parse(users) : []

    // Check if user already exists
    if (usersList.some((u) => u.email === email)) {
      return false
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    }

    usersList.push(newUser)
    localStorage.setItem('users', JSON.stringify(usersList))
    setUser(newUser)
    return true
  }

  const logout = () => {
    setUser(null)
  }

  const updateUser = (updates: Partial<User>) => {
    if (!user) return

    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)

    // Update in users list
    const users = localStorage.getItem('users')
    if (users) {
      const usersList: User[] = JSON.parse(users)
      const updatedUsersList = usersList.map((u) =>
        u.id === user.id ? updatedUser : u
      )
      localStorage.setItem('users', JSON.stringify(updatedUsersList))
    }
  }

  const addOrder = (order: Omit<Order, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return

    const newOrder: Order = {
      ...order,
      id: `order-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString()
    }

    setOrders((prev) => [newOrder, ...prev])
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateUser,
        orders: orders.filter((o) => o.userId === user?.id),
        addOrder
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

