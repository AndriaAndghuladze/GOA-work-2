import api from '../api/axsios'; 
import { useContext } from 'react';
import { UserContext } from '../App';


export default function Profile() {
    const { currentUser, setCurrentUser } = useContext(UserContext);

    const handleLogout = async () => {
        await api.post('logout/');
        setCurrentUser(null);
    };

    return (
        <div>
            <h1>Profile</h1>
            <ul>
                <li>Name: {currentUser?.name}</li>
                <li>Email: {currentUser?.email}</li>
            </ul>
            <button onClick={handleLogout}>Log out</button>
        </div>
    );
}