import React, { useState } from 'react';
import { auth } from '../firebase';
// 1. Add these imports for social providers
import {
    createUserWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    FacebookAuthProvider
} from 'firebase/auth';
import { Link, useNavigate } from "react-router-dom"

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Standard Email/Password Signup
    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/details');
        } catch (err) {
            setError(err.message);
        }
    };

    // 2. Google Signup Logic
    const handleGoogleSignup = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            navigate('/details');
        } catch (err) {
            setError(err.message);
        }
    };

    // 3. Facebook Signup Logic
    const handleFacebookSignup = async () => {
        const provider = new FacebookAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            navigate('/details');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', textAlign: 'center' }}>
            <h2>Sign Up</h2>
            <form onSubmit={handleSignup} style={{ textAlign: 'left' }}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>

                {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

                <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer', background: '#28a745', color: '#fff', border: 'none', marginBottom: '10px' }}>
                    Register with Email
                </button>
            </form>

            <div style={{ margin: '15px 0', color: '#666' }}>OR</div>

            {/* Social Buttons */}
            <button onClick={handleGoogleSignup} style={{ width: '100%', padding: '10px', cursor: 'pointer', background: '#db4437', color: '#fff', border: 'none', marginBottom: '10px' }}>
                Sign Up with Google
            </button>

            <button onClick={handleFacebookSignup} style={{ width: '100%', padding: '10px', cursor: 'pointer', background: '#4267B2', color: '#fff', border: 'none', marginBottom: '10px' }}>
                Sign Up with Facebook
            </button>

            <div style={{ marginTop: '20px' }}>
                <Link to="/" style={{ fontSize: '14px', textDecoration: 'none', color: '#007bff' }}>
                    Already have an account? Login
                </Link>
            </div>
        </div>
    );
};

export default Signup;