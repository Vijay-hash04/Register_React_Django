import { useState } from "react";
import api from "./api";
import "./Register.css";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("register/", {
                username: formData.username,
                password: formData.password,
            });

            setMessage(response.data.message);

            setFormData({
                username: "",
                password: "",
            });

        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.message);
            } else {
                setMessage("Unable to connect to the server.");
            }
        }
    };

    return (
    <div className="register-container">

        <div className="register-card">

            <h2>Create Account</h2>

            <p className="subtitle">
                Register to continue
            </p>

            {message && (
                <p className="message">
                    {message}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div className="input-group">
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">
                    Register
                </button>

            </form>

        </div>

    </div>
);
}

export default Register;