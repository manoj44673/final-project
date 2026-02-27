import { useState } from 'react';

export default function RequestForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // Don't submit empty text

    onAdd(title); // This sends the data up to App.jsx
    setTitle(''); // Clear the input
    alert("Request submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="request-form">
      <h3>Request Details</h3>
      <div className="flex">
        <input 
          type="text"
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Access to Server Room"
        />
        <button type="submit" className="bg-blue-500">Submit</button>
      </div>
    </form>
  );
}