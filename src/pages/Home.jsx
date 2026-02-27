import RequestForm from '../components/RequestForm';

export default function Home({ addRequest }) {
  return (
    <div className="container">
      <h1>Submit New Request</h1>
      <RequestForm onAdd={addRequest} />
    </div>
  );
}