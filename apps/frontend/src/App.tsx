import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState('pending');

  const checkServer = async () => {
    try {
      await fetch('http://localhost:3001');
      setStatus('online');
    } catch {
      setStatus('offline');
    }
  };

  return (
    <div>
      <h4>Server status: {status}</h4>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <button onClick={checkServer}>Check server</button>
    </div>
  );
};

export default App;
