"use client";

import * as client from "./client";
import { useEffect, useState } from "react";

export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const fetchWelcomeOnClick = async () => {
    const message = await client.fetchWelcomeMessage();
    setWelcomeOnClick(message);
  };
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  useEffect(() => {
    client.fetchWelcomeMessage().then(setWelcomeOnLoad);
  }, []);
  return (
    <div>
      <h4>Requesting on Click</h4>
      <button type="button" onClick={fetchWelcomeOnClick}>
        Fetch Welcome
      </button>
      <p>
        Response from server: <b>{welcomeOnClick}</b>
      </p>
      <h4>Requesting on Load</h4>
      <p>
        Response from server: <b>{welcomeOnLoad}</b>
      </p>
    </div>
  );
}
