import React, { useState } from 'react';
import api from '../api/axsios';

export default function ChangePassword() {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try{
            await api.post('/users/change-password/', {
            old_password: oldPassword,
            new_password: newPassword
        });
        } catch (error) {
            console.error(error?. response?.data || error.message);
        }



        console.log("ძველი პაროლი:", oldPassword);
        console.log("ახალი პაროლი:", newPassword);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>პაროლის შეცვლა</h2>
            
            <div>
                <input 
                    type="password" 
                    placeholder="ძველი პაროლი" 
                    value={oldPassword} 
                    onChange={(e) => setOldPassword(e.target.value)} 
                    required
                />
            </div>
            
            <br />
            
            <div>
                <input 
                    type="password" 
                    placeholder="ახალი პაროლი" 
                    value={newPassword} 
                    onChange={(e) => setNewPassword(e.target.value)} 
                    required
                />
            </div>
            
            <br />
            
            <button type="submit">შეცვლა</button>
        </form>
    );
}