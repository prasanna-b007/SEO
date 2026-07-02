import { useState } from "react";
import axios from "axios";

function Analyze() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const analyzeWebsite = async () => {
    const response = await axios.post("http://localhost:5000/api/analyze", { url });
    setResult(response.data);
  };

  return (
    <div>
      <h1>SEO Analyzer</h1>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button onClick={analyzeWebsite}>Analyze</button>
      {result && (
        <div>
          <h3>Title</h3>
          <p>{result.title}</p>
          <h3>Meta Description</h3>
          <p>{result.metaDescription}</p>
          <h3>H1 Count</h3>
          <p>{result.h1Count}</p>
          <p style={{ fontSize: "0.9em", color: "#888", marginTop: "20px" }}>
            Method: {result.method}
          </p>
        </div>
      )}
    </div>
  );
}

export default Analyze;
