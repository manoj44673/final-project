export default function ApprovalPanel({ requests, updateStatus }) {
  return (
    <div className="approval-list">
      {requests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        requests.map((req) => (
          <div key={req.id} className="request-card">
            <div className="info">
              <strong>{req.title}</strong>
              <p>Submitted by: {req.user}</p>
              <span className={`status-badge ${req.status.toLowerCase()}`}>
                {req.status}
              </span>
            </div>
            
            {req.status === "Pending" && (
              <div className="actions">
                <button onClick={() => updateStatus(req.id, 'Approved')} className="btn-approve">Approve</button>
                <button onClick={() => updateStatus(req.id, 'Rejected')} className="btn-reject">Reject</button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}