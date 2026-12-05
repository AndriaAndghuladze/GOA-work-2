import React, { useState } from 'react';
import axios from 'axsios';

export default function ChangePassword() {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        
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