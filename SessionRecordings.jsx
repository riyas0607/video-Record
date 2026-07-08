import { useState } from "react";

export default function SessionRecordings() {
  const [recordings, setRecordings] = useState([
    {
      id: "REC001",
      sessionName: "React Basics",
      duration: "45 mins",
      uploadedDate: "08 Jul 2026",
    },
    {
      id: "REC002",
      sessionName: "JavaScript ES6",
      duration: "1 hr 10 mins",
      uploadedDate: "07 Jul 2026",
    },
    {
      id: "REC003",
      sessionName: "Digital Classroom Demo",
      duration: "32 mins",
      uploadedDate: "06 Jul 2026",
    },
  ]);

  const handlePlay = (recording) => {
    alert(`Playing "${recording.sessionName}"`);
  };

  const handleDownload = (recording) => {
    alert(`Downloading "${recording.sessionName}"`);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recording?"
    );

    if (confirmDelete) {
      setRecordings(recordings.filter((record) => record.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Session Recordings</h1>

      {recordings.length === 0 ? (
        <p>No recordings available.</p>
      ) : (
        <div style={styles.grid}>
          {recordings.map((record) => (
            <div key={record.id} style={styles.card}>
              <h3>{record.sessionName}</h3>

              <p>
                <strong>Recording ID:</strong> {record.id}
              </p>

              <p>
                <strong>Duration:</strong> {record.duration}
              </p>

              <p>
                <strong>Uploaded Date:</strong> {record.uploadedDate}
              </p>

              <div style={styles.buttonContainer}>
                <button
                  style={{ ...styles.button, ...styles.play }}
                  onClick={() => handlePlay(record)}
                >
                  ▶ Play
                </button>

                <button
                  style={{ ...styles.button, ...styles.download }}
                  onClick={() => handleDownload(record)}
                >
                  ⬇ Download
                </button>

                <button
                  style={{ ...styles.button, ...styles.delete }}
                  onClick={() => handleDelete(record.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  heading: {
    marginBottom: "20px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    gap: "10px",
  },

  button: {
    flex: 1,
    border: "none",
    color: "#fff",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  play: {
    background: "#28a745",
  },

  download: {
    background: "#007bff",
  },

  delete: {
    background: "#dc3545",
  },
};