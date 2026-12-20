import { useState, useContext } from "react";
import apiClient from "../api/apiClient";
import { AuthContext } from "../context/authcontext";
import { useNavigate } from "react-router-dom";
import "./signup.css";

export default function Signup() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await apiClient.post("auth/signup", formData);

            const response = await apiClient.post("auth/login", {
                identifier: formData.email,
                password: formData.password
            });

            login(response.data.token);

        } catch (error) {
            console.error(error.response?.data || error.message);

            setError(
                error.response?.data?.message ||
                "Signup failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-card">

                <h2>Create Account</h2>
                <p>Sign up to start managing your tasks.</p>

                <form onSubmit={handleSubmit}>

                    {error && (
                        <p className="signup-error">{error}</p>
                    )}

                    <input
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username"
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>

                </form>

                <p className="signup-login">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}
