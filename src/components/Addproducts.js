import { useState } from "react";
import axios from "axios";

const Addproduct = () => {
  // Initialize product details hooks
  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductCost] = useState("");
  const [product_photo, setProductPhoto] = useState(null);

  // Hooks for information messages
  const [loading, setLoading] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Custom Styles
  const pageStyle = {
    backgroundColor: "#000000", // Pure black background
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a", // Deep charcoal card
    border: "1px solid #d4af37", // Gold border
    borderRadius: "12px",
    color: "#f8f9fa"
  };

  const goldHeaderStyle = {
    color: "#d4af37", // Gold for the title
    fontWeight: "bold"
  };

  const goldButtonStyle = {
    backgroundColor: "#d4af37",
    color: "#000", // Black text on gold button
    fontWeight: "bold",
    border: "none"
  };

  // Submit Function
  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait... uploading product");
    setMessage("");
    setError("");

    const data = new FormData();
    data.append("product_name", product_name);
    data.append("product_description", product_description);
    data.append("product_cost", product_cost);
    data.append("product_photo", product_photo);

    try {
      await axios.post("https://joykuria.alwaysdata.net/api/add_product", data);
      setLoading("");
      setMessage("Product Added successfully!");
      
      // Reset fields
      setProductName("");
      setProductDescription("");
      setProductCost("");
      setProductPhoto(null);
    } catch (error) {
      setLoading("");
      setError("Failed to add product. Please try again.");
    }
  };

  return (
    <div style={pageStyle}>
      {/* CSS for Light Placeholders & Focus states */}
      <style>
        {`
          .custom-input::placeholder {
            color: #ced4da !important;
            opacity: 0.7;
          }
          .custom-input:focus {
            background-color: #2a2a2a !important;
            color: white !important;
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 0.25rem rgba(212, 175, 55, 0.25) !important;
          }
          .custom-input {
            background-color: #212529 !important;
            border-color: #495057 !important;
            color: white !important;
          }
        `}
      </style>

      <div className="col-md-6 card shadow-lg p-4" style={cardStyle}>
        <form onSubmit={submit}>
          {/* Status Messages */}
          {loading && <div className="text-info mb-2 small">{loading}</div>}
          {message && <div className="text-success mb-2 small">{message}</div>}
          {error && <div className="text-danger mb-2 small">{error}</div>}

          <h3 className="text-center mb-4" style={goldHeaderStyle}>Upload Product</h3>

          <div className="mb-3">
            <input
              type="text"
              placeholder="Enter Product Name"
              className="form-control custom-input"
              value={product_name}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control custom-input"
              placeholder="Describe your Product"
              rows="3"
              value={product_description}
              onChange={(e) => setProductDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <input
              type="number"
              placeholder="Enter Product Cost"
              className="form-control custom-input"
              value={product_cost}
              onChange={(e) => setProductCost(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-secondary small">Browse/Upload Product Image</label>
            <input
              type="file"
              className="form-control custom-input"
              accept="image/*"
              onChange={(e) => setProductPhoto(e.target.files[0])}
              required
            />
          </div>

          <button type="submit" className="btn w-100 py-2" style={goldButtonStyle}>
            Upload Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addproduct;