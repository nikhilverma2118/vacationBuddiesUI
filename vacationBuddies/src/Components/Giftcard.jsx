import React from "react"; // CSS file import

const Giftcard = () => {
    return (
        <>
            <div className="container my-5 mt-5">
                <h2 className="fw-bold">
                    Yes, It's Only $19.95 <br /> <span className="text-primary">Yes, You Get A $40 Amazon Gift Card</span>
                </h2>
                <p className="text-black mb-5">Travel any time within the next 6 months.<br />
                    <div className="text-primary">(While supplies last.) </div>
                </p>
                <div className="card custom-card shadow rounded-4 overflow-hidden">
                    {/* Image Section */}
                    <div className="image-container">
                        <img src="/cardgift1.gif" alt="image not found" className="card-image"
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
                            Reserve Your 2-Night Vegas Getaway for $19.95 and Get Rewarded
                        </h5>
                        <p className="card-description text-secondary mb-4">
                            We've partnered with top resorts to offer exclusive getaways and gifts at a fraction of the cost.
                        </p>
                        <hr />

                        <div className="row features-list mb-4 text-secondary">
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i className="fa-solid fa-person me-2 text-dark"></i> Pampas Steakhouse for 2
                            </div>
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-utensils me-2 text-dark"></i>
                                2 Nights in a Vegas Resort
                            </div>

                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-wallet me-2 text-dark"></i>
                                $40 Amazon Gift Card
                            </div>
                            <div className="col-6 feature-item d-flex align-items-center mb-2">
                                <i class="fa-solid fa-folder me-2 text-dark"></i>
                                LA Comedy Club for 2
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
                        <span>We're serious! Only $19.95 for a limited time only</span>
                    </div>
                    <div className="d-flex mt-2 align-items-center justify-content-center">
                        <span className="text-primary me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span><a href="#">Read How it Work</a></span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Giftcard;
