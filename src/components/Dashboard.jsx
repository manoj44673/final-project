import { Link } from 'react-router-dom';

export default function Dashboard({ user, requests }) {
  return (
    <div className="dashboard">
      <nav>
        <Link to="/request">New Request</Link>
        <Link to="/admin">Admin Panel</Link>
      </nav>
      <h1>Welcome, {user.name}!</h1>
      <h2>Your Requests</h2>
      <ul>
        {requests.map(r => (
          <li key={r.id}>
            {r.title} - {r.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
