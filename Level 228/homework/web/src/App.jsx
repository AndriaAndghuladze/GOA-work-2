import MainPage from "./component/MainPage"
import Profile from "./component/Profile"
import Login from "./component/Login"
import Register from "./component/Register"
import Protected from "./component/Protected";
import ChangePassword from "./component/ChangePassword"
import ForgotPassword from "./component/ForgotPassowrd";
import UserProfile from "./component/UserProfile";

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
        <Route path="/" element={<Protected><MainPage/></Protected>}/>
        <Route path="/login" element={<Protected><Login/></Protected>}/>
        <Route path="/register" element={<Protected><Register/></Protected>}/>
        <Route path="/profile" element={<Protected><Profile/></Protected>}/>
        <Route path="/change-password" element={<Protected><ChangePassword/></Protected>}/>
        <Route path="/forgot-password" element={<Protected><ForgotPassword/></Protected>}/>
        <Route path="/user-profile/:id" element={<Protected><UserProfile/></Protected>}/>
      </Routes>
    </UserContext.Provider>
  )
}

export default App