import ApprovalPanel from '../components/ApprovalPanel';

export default function Admin({ requests, updateStatus }) {
  return (
    <div className="container">
      <h1>Admin Approvals</h1>
      <ApprovalPanel requests={requests} updateStatus={updateStatus} />
    </div>
  );
}