import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup({ setAuth }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }
    // Simulate signup success (no backend)
    setAuth(true);
    navigate('/dashboard');
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          style={{ display: 'block', margin: '10px auto', padding: '5px' }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ display: 'block', margin: '10px auto', padding: '5px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Signup</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}

export default Signup;