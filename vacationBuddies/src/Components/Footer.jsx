import React from "react";

const Footer = () => {
    return (
        <>
            <div className="container-fluid main-footer p-0">
                <div className="row">
                    <img src="/footer-logo1.jpg" className='w-25 ' alt="" />
                    <footer className="footer">
                        <div className="footer-container">
                            <div className="footer-section footer-logo-section">
                                <div className="footer-logo">
                                    <img src="/footerlogo2.jpg" alt="Vacation Buddies" className="logo-icon" />
                                </div>
                                <p className="footer-contact font-size3 ">
                                    <a href="mailto:support@thevacationbuddies.com" className="bg-light p-2 text-black rounded-5">support@thevacationbuddies.com</a>
                                </p>
                                <p className="footer-contact font-size3 mt-3">
                                    <a href="tel:+18888128339" className="bg-light p-2 text-black rounded-5">(888) 812-8339</a>
                                </p>
                                <small className="font-size3">Call Us! <strong>9am - 6pm PST, 7 Days</strong></small>
                            </div>


                            <div className="footer-section ms-5">
                                <ul className="footer-links">
                                    <li><a href="#home">Home</a></li>
                                    <li><a href="#book">Book Your Dates</a></li>
                                    <li><a href="#packages">Free Packages</a></li>
                                </ul>
                            </div>


                            <div className="footer-section me-0">
                                <ul className="footer-links">
                                    <li><a href="/terms">Terms & Conditions</a></li>
                                    <li><a href="/privacy">Data Use Policy</a></li>
                                </ul>
                            </div>
                        </div>


                        <div className="footer-bottom font-size3">
                            <small>© 2025 The Vacation Buddies</small>
                            <small>Promotions Offered to Advertise Timeshare</small>
                            <small>This Site Was Baked With Love by Snackable Technology</small>
                        </div>
                    </footer>
                </div>

            </div>


        </>
    );
};

export default Footer;
