"use client";

import axios from "axios";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

type ConnectionStatus = {
  state: string;
  readyState: number;
  host?: string;
  name?: string;
};

export default function Connection() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const readStatus = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${HTTP_SERVER}/lab6/connection`);
      setStatus(response.data);
    } catch (e) {
      setStatus(null);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="wd-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <h4>Read connection status</h4>
      <button
        type="button"
        id="wd-read-connection-status"
        onClick={readStatus}
        disabled={loading}
      >
        {loading ? "Reading..." : "Read connection status"}
      </button>
      {!status && !error && <p>Click to read the connection status.</p>}
      {status && (
        <ul>
          <li>
            State: <b>{status.state}</b> (readyState {status.readyState})
          </li>
          {status.host && <li>Host: {status.host}</li>}
          {status.name && <li>Database: {status.name}</li>}
        </ul>
      )}
      {error && (
        <p style={{ color: "red" }}>Could not reach server: {error}</p>
      )}
    </div>
  );
}
