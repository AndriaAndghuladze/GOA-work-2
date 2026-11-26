import MainPage from "./component/MainPage"
import Profile from "./component/Profile"
import Login from "./component/Login"
import Register from "./component/Register"
import { createContext, useEffect, useState } from "react"
import api from "./api/axsios"
import { Routes, Route } from "react-router-dom"

export const UserContext = createContext({})

function App() {
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const getCurrentUser = async () => {
      const response = await api.get('users/me/')
      setCurrentUser(response.data)
    }
    getCurrentUser()
  }, [])

  console.log(currentUser)
  
  return (
    <UserContext.Provider value={{currentUser, setCurrentUser}}>
      <Routes>
        <Route path="/" index element={<MainPage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
    </UserContext.Provider>
  )
}

export default App