import { UserContext } from "../App"
import { useContext, useEffect, useState } from "react"
import api from "../api/axsios"

export default function Profile() {
    const { currentUser, setCurrentUser } = useContext(UserContext)
    const [isEditing, setIsEditing] = useState(false)
    const [userUpdatedData, setUserUpdatedData] = useState({
        name: '',
        email: ''
    })

    useEffect(() => {
        if (currentUser) {
            setUserUpdatedData({
                name: currentUser.name || '',
                email: currentUser.email || ''
            })
        }
    }, [currentUser])

    const handleLogOut = async () => {
        try {
            await api.post('logout/')
            setCurrentUser(null)
        } catch (e){
            console.log(e)
        }
    }

    const handleEdit = async () => {
        try {
            await api.patch('users/me/', userUpdatedData)
            setCurrentUser(userUpdatedData)
            setIsEditing(false)
        } catch(er){
            console.log(er)
        }
    }
    
    const handleChange = (e) => {
        const name = e.target.name
        const value = e.target.value
        setUserUpdatedData({...userUpdatedData, [name]: value})
    }    
    
    return (
        <>
            <h1>Profile</h1>
            <button onClick={() => setIsEditing(!isEditing)}>edit profile</button>
            
            {
                isEditing ? 
                <ul>
                    <li>Name: <input type="text" placeholder="name" name="name" value={userUpdatedData?.name} onChange={handleChange} /></li>
                    <li>Email: <input type="email" placeholder="email" name="email" value={userUpdatedData?.email} onChange={handleChange} /></li>
                </ul> : 
                <ul>
                    <li>Name: {currentUser?.name}</li>
                    <li>Email: {currentUser?.email}</li>
                </ul>
            }

            {
                isEditing ? 
                <>
                    <button onClick={handleEdit}>Submit</button>
                    <br />
                    <br />
                </> : null
            }

            <button onClick={handleLogOut}>log out</button>
        </>
    )
}