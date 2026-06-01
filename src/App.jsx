import { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleImageChange(event) {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      return;
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
  }

  async function handleUpload() {
    if (!image) {
      alert("Please upload a car image first");
      return;
    }

    const formData = new FormData();

    formData.append("image", image);

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5001/api/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Could not connect to backend");
    } finally {
      setLoading(false);
    }
  }

  function calculatePremium(vehicleType) {
    if (vehicleType === "Sedan") {
      return "$800 per year";
    }

    if (vehicleType === "SUV") {
      return "$1,100 per year";
    }

    if (vehicleType === "Truck") {
      return "$1,500 per year";
    }

    return "Premium not available";
  }

  return (
    <div className="app">
      <div className="card">
        <h1>Turners Vehicle Classifier</h1>

        <p>
          Upload a vehicle image. The app will identify whether it is a sedan,
          SUV, or truck.
        </p>

        <input type="file" accept="image/*" onChange={handleImageChange} />

        {preview && (
          <img src={preview} alt="Uploaded vehicle" className="preview" />
        )}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Checking..." : "Identify Vehicle"}
        </button>

        {result && (
          <div className="result">
            <h2>Result</h2>

            <p>
              Vehicle Type: <strong>{result.vehicleType}</strong>
            </p>

            <p>
              Confidence:{" "}
              <strong>{(result.probability * 100).toFixed(2)}%</strong>
            </p>

            <p>
              Estimated Insurance Premium:{" "}
              <strong>{calculatePremium(result.vehicleType)}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
