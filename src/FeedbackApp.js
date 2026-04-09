import React, { useState, useEffect } from "react";
import axios from "axios";

function FeedbackApp() {
  const [feedback, setFeedback] = useState("");
  const [allFeedback, setAllFeedback] = useState([]);
  const [message, setMessage] = useState("");

  const submitFeedback = async () => {
    if (!feedback.trim()) {
      setMessage("Please enter some feedback!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/feedback/submit",
        feedback,
        { headers: { "Content-Type": "text/plain" } }
      );
      setMessage(response.data);
      setFeedback(""); // clear input
      fetchAllFeedback();
    } catch (error) {
      setMessage("Error submitting feedback");
      console.error(error);
    }
  };

  const fetchAllFeedback = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/feedback/all");
      setAllFeedback(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllFeedback();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Feedback App</h2>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Type feedback..."
        rows={4}
        cols={50}
      />
      <br />
      <button onClick={submitFeedback} style={{ marginTop: "10px" }}>
        Submit
      </button>
      <p>{message}</p>

      <h3>All Feedback:</h3>
      <ul>
        {allFeedback.map((f, index) => (
          <li key={index}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

export default FeedbackApp;