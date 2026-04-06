import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (isLogin) {
                await login(username, password);
                navigate("/");
            } else {
                await register(username, password);
                setIsLogin(true); // switch to login after successful register
                alert("Registration successful! Please login.");
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || "An error occurred");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[70vh] animate-fade-in">
            <div className="glass p-8 rounded-2xl w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">{isLogin ? "Welcome Back" : "Create Account"}</h2>
                
                {error && <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded mb-4 text-sm">{error}</div>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Username</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={e => setUsername(e.target.value)} 
                            className="w-full px-4 py-2 bg-gray-800/50 rounded-lg border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Password</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={e => setPassword(e.target.value)} 
                            className="w-full px-4 py-2 bg-gray-800/50 rounded-lg border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-colors py-3 mt-4 shadow-lg shadow-blue-500/30">
                        {isLogin ? "Login" : "Sign Up"}
                    </button>
                    <p className="text-center text-sm text-slate-400 mt-4 cursor-pointer hover:text-white transition-colors" onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
