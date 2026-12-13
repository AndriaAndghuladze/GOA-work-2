    import { useState } from "react";
    import api from "../api/axsios";

    export default function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [msg, setMsg] = useState("");

    const handleForgot = async (e) => {
        e.preventDefault();
        try {
        await api.post("users/forgot-password/", { email });
        setMsg("send code email");
        setStep(2);
        } catch (err) {
        setMsg(err.response?.data?.error || "error");
        }
    };

    const handleReset = async (e) => {
        e.preventDefault();
        try {
        const res = await api.post("users/reset-password/", {
            email,
            code,
            new_password: newPassword,
        });
        setMsg(res.data.message);
        } catch (err) {
        setMsg(err.response?.data?.error || "error");
        }
    };

    return (
        <div>
        <h2>Reset Password</h2>
        {msg && <p>{msg}</p>}

        {step === 1 ? (
            <form onSubmit={handleForgot}>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button type="submit">Send Code</button>
            </form>
        ) : (
            <form onSubmit={handleReset}>
            <input type="text" placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)}required/>
            <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
            />
            <button type="submit">Reset Password</button>
            </form>
        )}
        </div>
    );
    }