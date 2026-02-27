import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Login from './components/Login';
import './index.css';

function App() {
  // This state holds all requests for the entire session
  const [requests, setRequests] = useState([
    { id: 1, title: "Sample: Repair Laptop", status: "Pending", user: "Employee" }
  ]);

  // Function to add a new request from the Form
  const addRequest = (title) => {
    const newReq = {
      id: Date.now(),
      title: title,
      status: "Pending",
      user: "Current User"
    };
    setRequests([...requests, newReq]);
  };

  // Function to Approve/Reject from the Admin Panel
  const updateStatus = (id, newStatus) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  return (
    <Router>
      <nav>
        <div className="nav-container">
          <Link to="/">User Portal</Link>
          <Link to="/admin">Admin Panel</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home addRequest={addRequest} />} />
        <Route path="/admin" element={<Admin requests={requests} updateStatus={updateStatus} />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;