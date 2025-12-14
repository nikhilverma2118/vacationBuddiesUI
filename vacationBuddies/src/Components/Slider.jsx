
import React from 'react';

const Slider = () => {
    return (
        <>
            <div className="slid-container">
                {/* Background Video */}
                <video autoPlay loop muted playsInline className="bg-video">
                    <source src="/slider.mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Content */}
                <div className="content-overlay  justify-content-center align-items-center  text-white">
                    <div className="px-4 py-4 ms-5 w-75">
                        <p className=" mb-3 fs-6 fs-md-5" data-aos="fade-down">
                            ⭐⭐⭐⭐⭐ Trusted by over 20,000 travelers since 2012
                        </p>
                        <h1 className="fw-bold display-md-4" data-aos="fade-down">Unlock free access to</h1>
                        <h1 className="fw-bold  display-md-4" data-aos="fade-down">
                            Las Vegas' best <br /> <span className="text-primary">show tickets</span>
                        </h1>
                        <div className="d-flex flex-column flex-md-row  align-items-center gap-3 mt-4">
                            <button className="btn slid-btn1 btn-light px-4 py-2 fw-bold rounded-pill w-md-auto" data-aos="zoom-in">
                                Reserve Your Free Package Now →
                            </button>
                            <button className="btn slid-btn2 btn-outline-light px-4 py-2 fw-bold rounded-pill w-md-auto" data-aos="zoom-in">
                                Reserve 2 Hotel Nights for $20 →
                            </button>
                        </div>
                        <p className="mt-4 fs-6" data-aos="fade-up">
                            Reserve a free package instantly.<br />
                            <strong>No purchase or payment info required.</strong>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Slider;

