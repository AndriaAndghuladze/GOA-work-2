import { useLocation, useNavigate } from "react-router-dom"
import { useContext } from "react"
import { UserContext } from "../App"

const Protected = ({children}) => {
    const { currentUser } = useContext(UserContext)
    const location = useLocation()
    const navigate = useNavigate()
    const loggedIn = currentUser?.id !== null


    if (location.pathname === '/' || location.pathname === '/profile' || location.pathname === '/change-password' || location.pathname === '/forgot-password' || location.pathname.startsWith('/user-profile/')) {
        if (!loggedIn){
            navigate('/login')
        }
    }

    if (location.pathname === '/login' || location.pathname === '/register'){
        if (loggedIn){
            navigate('/')
        }
    }

    return (
        children
    )
}

export default Protected