import React from 'react';

const OffersSlider = () => {
    return (
        <>
            <div className="container my-5" id="book">
                <h2 className="fw-bold">
                    Get Two Nights in a Vegas Resort <span className="text-primary">for Only $19.95</span>
                </h2>
                <p className="text-black mb-5">
                    Yes, it's actually only $19.95 total. <a href="#" className='text-black'>Learn how.</a><br />
                    <a href="#" className="text-primary">(+ Get a free $40 Amazon gift card to use asap!)</a>
                </p>

                <div className="offers-slider d-flex overflow-auto mt-4 pb-4 box-shadow ">
                    {/* Card 1 */}
                    <div className="landscape-card d-flex flex-column w-50 flex-md-row shadow rounded-4 me-3">
                        <div className="video-side w-50 rounded-start-4 overflow-hidden">
                            <video src="/cardvideo1.mp4" autoPlay loop muted playsInline className="w-100 h-100 object-fit-cover" />
                        </div>
                        <div className="content-side w-75 p-3 d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="fw-bold">2-Night Vegas Stay</h5>
                                <p className="text-muted small mb-1">
                                    <i class="fa-solid fa-location-dot"></i> Vegas Strip Adjacent
                                </p>
                                <hr />
                                <ul className="list-unstyled mb-2">
                                    <li><i className="fa-solid fa-person me-2"></i>2 Nights for 4 Guests</li>
                                    <li><i class="fa-solid fa-tree me-2"></i>Resort Nights</li>
                                </ul>
                                <div className="d-flex align-items-center mb-1">
                                    <span className="text-success fw-bold me-2">4.5</span>
                                    <img src="/offerratting.jpg" alt="TripAdvisor" style={{ height: '20px' }} />
                                </div>
                            </div>
                            <div className="d-grid gap-2">
                                <button className="btn btn-dark rounded-pill fw-bold">Show More Info</button>
                                <button className="btn btn-primary rounded-pill fw-bold">Reserve Free Tickets</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}

                    <div className="landscape-card d-flex flex-column w-50 flex-md-row shadow rounded-4 me-3">
                        <div className="video-side w-50 rounded-start-4 overflow-hidden">
                            <video src="/cardvideo2.mp4" autoPlay loop muted playsInline className="w-100 h-100 object-fit-cover" />
                        </div>
                        <div className="content-side w-75 p-3 d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="fw-bold">
                                    LA Comedy Club</h5>
                                <p className="text-muted small mb-2">
                                    <i class="fa-solid fa-location-dot"></i>
                                    The STRAT
                                </p>
                                <hr />
                                <ul className="list-unstyled mb-1">
                                    <li><i class="fa-solid fa-tags me-2"></i>
                                        2 Admission for Two</li>
                                    <li><i class="fa-solid fa-microphone me-2"></i>
                                        Nightly Shows</li>
                                </ul>
                                <div className="d-flex align-items-center mb-2">
                                    <span className="text-success fw-bold me-2">4.5</span>
                                    <img src="/offerratting.jpg" alt="TripAdvisor" style={{ height: '20px' }} />
                                </div>
                            </div>
                            <div className="d-grid gap-2">
                                <button className="btn btn-dark rounded-pill fw-bold">Show More Info</button>
                                <button className="btn btn-primary rounded-pill fw-bold">Reserve Free Tickets</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}

                    <div className="landscape-card d-flex flex-column w-50 flex-md-row shadow rounded-4 me-3">
                        <div className="video-side w-50 rounded-start-4 overflow-hidden">
                            <video src="/cardvideo4.mp4" autoPlay loop muted playsInline className="w-100 h-100 object-fit-cover" />
                        </div>
                        <div className="content-side w-75 p-3 d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="fw-bold">
                                    $40 Amazon Card</h5>
                                <p className="text-muted small mb-1">
                                    <i class="fa-solid fa-location-dot"></i>
                                    Use Now or Later
                                </p>
                                <hr />
                                <ul className="list-unstyled mb-2">
                                    <li><i class="fa-solid fa-gift me-2"></i>Amazon.com Gift Card</li>
                                    <li><i class="fa-solid fa-envelope me-2"></i>
                                        Delivered digitally</li>
                                </ul>
                                <div className="d-flex align-items-center mb-1">
                                    <span className="text-success fw-bold me-2">4.5</span>
                                    <img src="/offerratting.jpg" alt="TripAdvisor" style={{ height: '20px' }} />
                                </div>
                            </div>
                            <div className="d-grid gap-2">
                                <button className="btn btn-dark rounded-pill fw-bold">Show More Info</button>
                                <button className="btn btn-primary rounded-pill fw-bold">Reserve Free Tickets</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 4 */}

                    <div className="landscape-card d-flex flex-column w-50 flex-md-row shadow rounded-4 me-3">
                        <div className="video-side w-50 rounded-start-4 overflow-hidden">
                            <video src="/cardvideo1.mp4" autoPlay loop muted playsInline className="w-100 h-100 object-fit-cover" />
                        </div>
                        <div className="content-side w-75 p-3 d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="fw-bold">Lunch for Two</h5>
                                <p className="text-muted small mb-2">
                                    <i class="fa-solid fa-location-dot"></i>
                                    Pampas Steakhouse
                                </p>
                                <hr />
                                <ul className="list-unstyled mb-2">
                                    <li><i class="fa-solid fa-utensils me-2"></i>
                                        In Planet Hollywood</li>
                                    <li><i class="fa-solid fa-bowl-food me-2"></i>Tableside Buffet</li>
                                </ul>
                                <div className="d-flex align-items-center mb-1">
                                    <span className="text-success fw-bold me-2">4.5</span>
                                    <img src="/offerratting.jpg" alt="TripAdvisor" style={{ height: '20px' }} />
                                </div>
                            </div>
                            <div className="d-grid gap-2">
                                <button className="btn btn-dark rounded-pill fw-bold">Show More Info</button>
                                <button className="btn btn-primary rounded-pill fw-bold">Reserve Free Tickets</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default OffersSlider;
