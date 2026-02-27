import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const users = [
  { name: 'user1', password: 'Manoj@123', role: 'user' },
  { name: 'admin', password: 'Manoj@123', role: 'admin' }
];

export default function Login({ setUser }) {
  const [credentials, setCredentials] = useState({ name: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = users.find(u => u.name === credentials.name && u.password === credentials.password);
    if (user) {
      setUser(user);
      const from = location.state?.from?.pathname || (user.role === 'admin' ? '/admin' : '/dashboard');
      navigate(from, { replace: true });
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login">
      <h1>Workflow Portal Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={credentials.name}
          onChange={(e) => setCredentials({ ...credentials, name: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        />
        <button type="submit">Login</button>
        {error && <p style={{color: 'red'}}>{error}</p>}
      </form>
      <p>Demo: user1/Manoj@123 or admin/Manoj@123</p>
    </div>
  );
}
