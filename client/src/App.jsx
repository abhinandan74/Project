import { useEffect, useState } from 'react';

const STORAGE_KEY = 'emailSlicerRecent';

function App() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [domain, setDomain] = useState('');
  const [error, setError] = useState('');
  const [recent, setRecent] = useState([]);

  // Load recent sliced emails from local storage when the app starts.
  useEffect(() => {
    // Load the saved recent emails from localStorage when the app starts.
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setRecent(JSON.parse(saved));
    }
  }, []);

  const saveRecent = (entry) => {
    // Keep only the last 5 entries and store them in localStorage.
    const next = [entry, ...recent].slice(0, 5);
    setRecent(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setUsername('');
    setDomain('');

    // Simple client-side validation to ensure the email contains @.
    if (!email.includes('@')) {
      setError('Please enter a valid email address that contains @.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/slice-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Invalid email.');
        return;
      }

      setUsername(data.username);
      setDomain(data.domain);
      saveRecent({ email, username: data.username, domain: data.domain });
    } catch (fetchError) {
      setError('Unable to reach the backend. Start the server and try again.');
    }
  };

  return (
    <div className="app-container">
      <h1>Email Slicer</h1>
      <form onSubmit={handleSubmit} className="email-form">
        <label htmlFor="email">Enter your email:</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="abc@gmail.com"
        />
        <button type="submit">Slice Email</button>
      </form>

      {error && <p className="error-text">{error}</p>}

      {username && domain && (
        <div className="result-box">
          <h2>Result</h2>
          <p>
            <strong>Username:</strong> {username}
          </p>
          <p>
            <strong>Domain:</strong> {domain}
          </p>
        </div>
      )}

      <div className="recent-box">
        <h2>Last 5 Sliced Emails</h2>
        {recent.length === 0 ? (
          <p>No sliced emails yet.</p>
        ) : (
          <ul>
            {recent.map((item, index) => (
              <li key={`${item.email}-${index}`}>
                <span>{item.email}</span>
                <span className="small">{item.username} / {item.domain}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
