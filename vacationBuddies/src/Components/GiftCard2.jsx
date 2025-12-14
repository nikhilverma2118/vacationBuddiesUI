import React from "react"; // CSS file import

const GiftCard2 = () => {
    return (
        <>
            <div className="container my-5 mt-5">
                <h2 className="fw-bold">
                    Reserve Your Free Package Now <br /> <span className="text-primary">Zero Payment Info Required
                    </span>
                </h2>
                <p className="text-black mb-5">Reserve experiences for as soon as tomorrow.<br />
                    <div className="text-primary">(While supplies last.) </div>
                </p>
                <div className="card custom-card shadow rounded-4 overflow-hidden">
                    {/* Image Section */}
                    <div className="image-container">
                        <img src="/cardgift2.gif" alt="image not found" className="card-image"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="card-content p-4">
                        <div className="rating d-flex align-items-center mb-3">
                            <span className="rating-score fw-bold text-success me-2">4.5</span>
                            <img src="/offerratting.jpg" alt="image not found" className="rating-icon"
                            />
                        </div>
                        <h5 className="card-title fw-bold mb-3">
                            Reserve Free Top-Rated Vegas Experiences Instantly
                        </h5>
                        <p className="card-description text-secondary mb-4">
                            Reserve experiences for as soon as tomorrow. Flexible booking options available.
                        </p>
                        <hr />

                        <div className="row features-list mb-4 text-secondary">
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-globe me-2 text-dark"></i>2 Free Sphere Passes
                            </div>
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-person me-2 text-dark"></i>
                                Free 2-Day Tesla Rental
                            </div>

                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-folder me-2 text-dark"></i>
                                Blue Man VIP Night
                            </div>
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-regular fa-compass me-2 text-dark"></i>
                                High Roller Package
                            </div>
                        </div>

                        <button className="btn btn-primary reserve-btn w-100 rounded-pill fw-bold">
                            Reserve Package
                        </button>
                    </div>
                </div>
                <div>
                    <div className="d-flex mt-4 align-items-center justify-content-center">
                        <span className="text-primary me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span>
                            Questions? <a href="#">Check Out the FAQ</a></span>
                    </div>
                    <div className="d-flex mt-2 align-items-center justify-content-center">
                        <span className="text-primary me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span><a href="#">Read How it Works</a></span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default GiftCard2;
