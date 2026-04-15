import { Link } from "react-router-dom"; 
import { useState } from "react"; 
import axios from "axios"; 

const Signup = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");

    // Styles
    const pageStyle = {
        backgroundColor: "#000000",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        color: "#f8f9fa"
    };

    const cardStyle = {
        backgroundColor: "#1a1a1a",
        border: "1px solid #d4af37",
        borderRadius: "12px",
    };

    const goldButtonStyle = {
        backgroundColor: "#d4af37",
        color: "#000",
        fontWeight: "bold",
        border: "none"
    };

    const submit = async (e) => {
        e.preventDefault(); 
        setLoading("Uploading data...");
        try {
            const data = new FormData();
            data.append('username', username);
            data.append('email', email);
            data.append('passwd', password);
            data.append('phone', phone);

            await axios.post("https://joykuria.alwaysdata.net/api/signup", data);
            setLoading("Success!");
            setUsername(""); setEmail(""); setPassword(""); setPhone("");
        } catch (error) {
            setLoading("");
            alert("An error occurred");
        }
    };

    return (
        <div style={pageStyle} className="container-fluid">
            {/* Custom CSS to make placeholders light */}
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
                `}
            </style>

            <div className="row justify-content-center w-100">
                <div className="col-md-5 card shadow-lg p-4" style={cardStyle}>
                    <h2 className="text-center mb-4" style={{ color: "#d4af37" }}>Signup</h2>
                    
                    <form onSubmit={submit}>
                        <div className="text-info mb-2 text-center">{loading}</div>

                        <div className="mb-3">
                            <input 
                                type="text" 
                                className="form-control bg-dark text-light border-secondary custom-input" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username" 
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <input 
                                type="email" 
                                className="form-control bg-dark text-light border-secondary custom-input" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email Address" 
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <input 
                                type="password" 
                                className="form-control bg-dark text-light border-secondary custom-input"
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password" 
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <input 
                                type="text" 
                                className="form-control bg-dark text-light border-secondary custom-input" 
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Phone Number" 
                                required
                            />
                        </div>

                        <button type="submit" className="btn w-100 mb-3 py-2" style={goldButtonStyle}>
                            Create Account
                        </button>
                    </form>

                    <div className="text-center">
                        <span className="text-secondary small">Already have an account?</span>{" "}
                        <Link to='/signin' style={{ color: "#d4af37", textDecoration: "none", fontWeight: "500" }}>
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;