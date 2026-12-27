import api from "../api/axsios"
import { useState, useEffect } from "react"
import {Link} from "react-router-dom"
import { useContext } from "react"
import { UserContext } from "../App"

function MainPage() {

    const { currentUser } = useContext(UserContext)

    const [tasks, setTasks] = useState([])
    const [task, setTask] = useState('')
    const [editingTaskID, setEditingTaskID] = useState(null)
    const [editingValue, setEditingValue] = useState('')
    const [usersInfo, setUsersInfo] = useState(null)


    const getTasks = async () => {
        const response = await api.get('tasks/') // ვაგზავნით get request ს http://127.0.0.1:8000/api/tasks/ მისამართზე
        setTasks(response.data)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await api.post('tasks/', {
                title: task
            })
            setTasks(prev => [...prev, response.data])
        } catch (er){
            console.log(er.response?.data)
        }
    }
    
    const handleDelete = async (id) => {
        await api.delete(`tasks/${id}/`)
        setTasks(prev => prev.filter(tsk => tsk.id !== id))
    }

    const getUsersInfo = async () => {
        const response = await api.get('users/')
        setUsersInfo(response.data)
    }
    
    useEffect(() => {
        getTasks()
        getUsersInfo()
    }, [])
    
    const handleEditSubmit = async (e) => {
        e.preventDefault()
        const response = await api.patch(`tasks/${editingTaskID}/`, {
            title: editingValue
        })
        setEditingTaskID(null)
        setEditingValue('')
        setTasks(prev => {
            const changeIndex = prev.findIndex(tsk => tsk.id == editingTaskID)
            prev[changeIndex] = response.data 
            return prev
        })
    }



    return (

        <>
            <ul>
                {
                    usersInfo?.map(user => {
                        if (user.id === currentUser.id) return null
                        return <Link to={`/user-profile/${user.id}`}><li key={`user-${user.id}`}>{user.username}</li></Link> 
                    })
                }
            </ul>

            

            <form onSubmit={handleSubmit}>
                <input type="text" name="task" onChange={(e) => setTask(e.target.value)} />
                <button type="submit">submit</button>
            </form>
            
            <section>
                {
                    tasks?.map(task => {
                        return <div key={`task-${task.id}`}>
                        <h2>{task.title}</h2>
                        {
                            editingTaskID === task.id ? <form onSubmit={handleEditSubmit}>
                                <input type="text" name="editValue" onChange={(e) => setEditingValue(e.target.value)} />
                                <button type="submit">submit</button>
                            </form> : <>
                                <button onClick={() => handleDelete(task.id)}>delete</button>
                                <button onClick={() => setEditingTaskID(task.id)}>edit</button>
                            </>
                        }
                        </div>
                    })
                }
            </section>


        </>
    )
}

export default MainPage