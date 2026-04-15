import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Getproduct = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const image_url = "https://joykuria.alwaysdata.net/static/images/";

    const getproducts = async () => {
        setLoading("Please wait...");
        try {
            const response = await axios.get("https://joykuria.alwaysdata.net/api/get_products_details");
            setProducts(response.data);
            setLoading("");
        } catch (error) {
            setLoading("");
            setError("There is an error!");
        }
    };

    useEffect(() => {
        getproducts();
    }, []);

    return (
        <div className="container-fluid bg-black min-vh-100 pb-5 text-white">
            
            {/* 1. CAROUSEL SECTION */}
            <div id="productCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#productCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#productCarousel" data-bs-slide-to="1"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active" data-bs-interval="3000">
                        <img 
                            src="https://vox.com" 
                            className="d-block w-100" 
                            style={{height: "450px", objectFit: "cover", filter: "brightness(70%)"}} 
                            alt="Snacks World" 
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <h2 style={{color: '#ffd700'}}>Explore Global Flavors</h2>
                            <p>Discover snacks from every corner of the world.</p>
                        </div>
                    </div>
                    <div className="carousel-item" data-bs-interval="3000">
                        <img 
                            src="https://eatingwell.com" 
                            className="d-block w-100" 
                            style={{height: "450px", objectFit: "cover", filter: "brightness(70%)"}} 
                            alt="Healthy Snacks" 
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <h2 style={{color: '#ffd700'}}>Sweet or Salty?</h2>
                            <p>We have the perfect treat for every craving.</p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

            <div className="container">
                <h3 className="text-center mb-4" style={{color: '#ffd700'}}>Available Products</h3>
                
                {loading && <p className="text-center text-white">{loading}</p>}
                {error && <p className="text-danger text-center">{error}</p>}

                <div className="row">
                    {products.map((product) => (
                        <div className="col-md-3 mb-4" key={product.id}>
                            <div className="card h-100 product-card shadow">
                                <img 
                                    className="card-img-top p-2" 
                                    style={{height: "250px", objectFit: "contain"}}
                                    src={image_url + product.product_photo} 
                                    alt={product.product_name} 
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{product.product_name}</h5>
                                    <p className="card-text text-white small">{product.product_description}</p>
                                    <b className="mt-auto text-warning fs-5">Ksh {product.product_cost}</b>
                                    
                                    {/* Updated Gold Button */}
                                    <button 
                                        className="btn btn-gold mt-3 w-100" 
                                        onClick={() => navigate('/makepayment', { state: { product } })}
                                    >
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Getproduct;
