import { useEffect, useState } from "react";

export default function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function checkHealth() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/health");
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error?.message || "Health check failed");
      }
      setHealth(json.data);
    } catch (err) {
      setError(err.message || "Could not reach backend");
      setHealth(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <main className="page">
      <section className="card">
        <h1>AfterBuy</h1>
        <p className="subtitle">
          Track what you are owed, by when, with the proof to chase it.
        </p>

        {loading && <p className="status">Checking backend connection...</p>}

        {!loading && error && (
          <div className="box box-error">
            <p>
              <strong>API unreachable:</strong> {error}
            </p>
            <button onClick={checkHealth}>Retry</button>
          </div>
        )}

        {!loading && health && (
          <div className="box box-ok">
            <p>
              <strong>API status:</strong> {health.status}
            </p>
            <p>
              <strong>Database:</strong> {health.db}
            </p>
            <p>
              <strong>Server time:</strong> {health.timestamp}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
