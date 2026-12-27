import {useParams} from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axsios";




export default function UserProfile() {
    const { id } = useParams();

    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await api.get(`users/${id}/`);
                setUserData(response.data);
            } catch (error) {
                console.error("Error fetching user data:", error);
            }
        };

        fetchUserData();
    }, [id]);

    return (
        <div>
            <h1>User Profile</h1>
            {userData && (
                <div>

                    <p><strong>Username:</strong> {userData.username}</p>
                    <p><strong>Email:</strong> {userData.email}</p>
                    
                </div>
            )}

        </div>
    )

}