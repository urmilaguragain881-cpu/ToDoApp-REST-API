import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { AuthContext } from '../context/authcontext';
import './Login.css';

export default function Login() {
    const { login } = useContext(AuthContext);
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!identifier || !password) {
            setError('Please enter your email/username and password.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await apiClient.post('auth/login', {
                identifier,
                password
            });

            login(response.data.token);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Login failed. Please check your credentials and try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <form className="login-card" onSubmit={handleSubmit}>

                <div className="login-header">
                    <h2>Welcome Back</h2>
                    <p>Login to continue to your account</p>
                </div>

                {error && <p className="login-error">{error}</p>}

                <div className="login-field">
                    <label>Email or Username</label>
                    <input
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="Enter your email or username"
                        required
                    />
                </div>

                <div className="login-field">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <p className="signup-text">
                    Don't have an account?
                    <Link to="/signup">Sign Up</Link>
                </p>

            </form>
        </div>
    );
}
