import { useEffect, useState } from "react";

function StatusItem({ name, status }) {
  const color = {
    ok: "green",
    down: "red",
    loading: "orange",
  }[status];

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px",
      borderRadius: "8px",
      background: "#f5f5f5",
      marginBottom: "10px"
    }}>
      <span>{name}</span>
      <span style={{ color, fontWeight: "bold" }}>
        {status.toUpperCase()}
      </span>
    </div>
  );
}

export default function StatusPage() {
  const [status, setStatus] = useState({
    backend: "loading",
    database: "loading",
    frontend: "ok",
  });

  useEffect(() => {
    async function checkStatus() {
      try {
        const res = await fetch("/api/health");
        const data = await res.json();

        if (res.ok) {
          setStatus({
            backend: data.services?.api === "up" ? "ok" : "down",
            database: data.services?.database === "up" ? "ok" : "down",
            frontend: "ok",
          });
        } else {
          setStatus(prev => ({ ...prev, backend: "down" }));
        }
      } catch {
        setStatus({
          backend: "down",
          database: "down",
          frontend: "ok",
        });
      }
    }

    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Status du système</h1>

      <StatusItem name="Backend API" status={status.backend} />
      <StatusItem name="Database" status={status.database} />
      <StatusItem name="Frontend" status={status.frontend} />
    </div>
  );
}
