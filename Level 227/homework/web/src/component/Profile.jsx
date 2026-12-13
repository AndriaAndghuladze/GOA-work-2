import { UserContext } from "../App"
import { useContext, useEffect, useState } from "react"
import api from "../api/axsios"

export default function Profile() {
    const { currentUser, setCurrentUser } = useContext(UserContext)
    const [isEditing, setIsEditing] = useState(false)
    const [userUpdatedData, setUserUpdatedData] = useState({
        name: '',
        email: '',
        profile_picture: null
    })

    const [isforgotPassword, setIsForgotPassword] = useState(false)
    const [forgotPasswordData, setForgotPasswordData] = useState({
        email: ''
    })

    const handleForgotPasswordChange = (e) => {
        const { name, value } = e.target
        setForgotPasswordData({ 
            ...forgotPasswordData,
            [name]: value
        })
    }

    const handleSendCode = async () => {
        try {
            await api.post('forgot-password/', forgotPasswordData)
        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        if (currentUser) {
            setUserUpdatedData({
                name: currentUser.name || '',
                email: currentUser.email || '',
                profile_picture: currentUser.profile_picture || null
            })
        }
    }, [currentUser])

    const handleLogOut = async () => {
        try {
            await api.post('logout/')
            setCurrentUser(null)
        } catch (e) {
            console.log(e)
        }
    }

    const handleEdit = async () => {
        try {
            let res
            if (typeof userUpdatedData.profile_picture === 'object' && userUpdatedData.profile_picture !== null) {
                const formData = new FormData()

                for (const [key, value] of Object.entries(userUpdatedData)) {
                    if (value !== undefined && value !== null) {
                        formData.append(key, value)
                    }
                }

                res = await api.patch('users/me/', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                })
            } else {
                const userData = {
                    name: userUpdatedData.name,
                    email: userUpdatedData.email
                }
                res = await api.patch('users/me/', userData)
            }
            setCurrentUser(res.data)
            setIsEditing(false)
        } catch (er) {
            console.log(er)
        }
    }

    const handleChange = (e) => {
        const { name, value, files } = e.target
        setUserUpdatedData({
            ...userUpdatedData,
            [name]: files ? files[0] : value
        })
    }

    return (
        <>
            <h1>Profile</h1>
            <button onClick={() => setIsEditing(!isEditing)}>edit profile</button>
            <button onClick={() => setIsForgotPassword(!isforgotPassword)}>forgot password</button>
            {
                isforgotPassword ?
                <div>
                    <h2>Forgot Password</h2>
                    <input type="email" placeholder="email" name="email" value={forgotPasswordData?.email} onChange={handleForgotPasswordChange} />
                    <button onClick={handleSendCode}>Send Code</button>
                </div> :
                null
            }
            {
                isEditing ?
                <ul>
                    <li>Photo: <input type="file" accept="image/*" name="profile_picture" onChange={handleChange} /></li>
                    <li>Name: <input type="text" placeholder="name" name="name" value={userUpdatedData?.name} onChange={handleChange} /></li>
                    <li>Email: <input type="email" placeholder="email" name="email" value={userUpdatedData?.email} onChange={handleChange} /></li>
                </ul> :
                <ul>
                    {currentUser?.profile_picture && (
                        <li><img src={currentUser.profile_picture} alt="profile" /></li>
                    )}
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

