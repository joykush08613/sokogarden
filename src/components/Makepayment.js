import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Makepayment = () => {
    // Extract the location and product data
    const location = useLocation();
    const navigate = useNavigate();
    const { product } = location.state || {};

    // State hooks
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // If no product is found (e.g., user refreshed the page), redirect back
    if (!product) {
        return (
            <div className="bg-black min-vh-100 d-flex flex-column align-items-center justify-content-center text-white">
                <p>No product selected.</p>
                <button className="btn btn-warning" onClick={() => navigate("/")}>Go Back</button>
            </div>
        );
    }

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("Please wait as we process your request...");

        try {
            const data = new FormData();
            data.append("phone", phone);
            data.append("amount", product.product_cost);

            // Post the data to the Api
            await axios.post("https://joykuria.alwaysdata.net/api/mpesa_payment", data);
            
            setMessage("STK Push sent! Please complete payment on your phone.");
        } catch (error) {
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center text-white px-3">
            <div 
                className="card p-4 shadow-lg border-secondary" 
                style={{ backgroundColor: "#111", maxWidth: "400px", width: "100%", borderRadius: "15px" }}
            >
                <h2 className="text-center mb-4" style={{ color: '#ffd700', fontWeight: 'bold' }}>
                    LIPA NA MPESA
                </h2>
                
                <div className="mb-4 border-bottom border-secondary pb-3">
                    <p className="mb-1 text-light small">Product</p>
                    <h5 className="mb-2 text-light">{product.product_name}</h5>
                    <p className="mb-0 fs-4" style={{ color: '#ffd700' }}>
                        Ksh {product.product_cost}
                    </p>
                </div>

                <form onSubmit={submit}>
                    {message && (
                        <div className={`alert ${message.includes("wrong") ? "alert-danger" : "alert-info"} py-2 small`}>
                            {message}
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label small text-light">Phone Number</label>
                        <input
                            type="text"
                            className="form-control bg-dark text-white border-secondary"
                            placeholder="e.g. 0712345678"
                            style={{ borderRadius: "8px" }}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="btn w-100 py-2 fw-bold" 
                        style={{ 
                            backgroundColor: "#ffd700", 
                            color: "#000",
                            border: "none",
                            fontSize: "1.1rem"
                        }}
                    >
                        {loading ? "Processing..." : "Pay Now"}
                    </button>
                </form>

                <button 
                    className="btn btn-link btn-sm w-100 mt-3 text-light text-decoration-none"
                    onClick={() => navigate(-1)}
                >
                    Cancel and go back
                </button>
            </div>
        </div>
    );
};

export default Makepayment;