import React from 'react';

const OffersSlider = () => {
    return (
        <>
            <div className="container my-5" id="packages">
                <h2 className="fw-bold">
                   Already Booked a Hotel? Check Out Our<span className="text-primary">Free Packages</span>
                </h2>
                <p className="text-black mb-5">
                    Reserve a 100% free package retailing at over $300. <a href="#" className='text-black'>Learn how.</a><br />
                    <div href="#" className="text-primary">One offer valid per household.</div>
                </p>

                <div className="offers-slider d-flex overflow-auto mt-4 pb-4 box-shadow ">
                    {/* Card 1 */}
                    <div className="landscape-card small-slider-card d-flex text-light flex-column flex-md-row shadow rounded-4 me-3">
                        <div className="video-side1 w-100 rounded-4 overflow-hidden">
                            <img src="/smallSlider1.avif" className="w-100 h-100 object-fit-cover" />
                            <div className="background-text ps-4 d-flex pt-5 flex-column justify-content-center">
                                <p className='fw-bold fs-3 my-0'>
                                    Free Sphere Passes</p>
                                <p className='my-0'>Admission For Two</p>
                                <img src="/offerratting2.png" alt="not found" className='position-relative z-2 mt-3 w-25' />
                                <div className='d-flex gap-4 my-4'>
                                    <button className='btn btn-light rounded-4 font-size2'>Read More</button>
                                    <button className='btn btn-primary rounded-4 font-size2'>Book A Free Tesla</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Card 2 */}

                    <div className="landscape-card small-slider-card d-flex text-light flex-column flex-md-row shadow rounded-4 me-3">
                        <div className="video-side1 w-100 rounded-4 overflow-hidden">
                            <img src="/smallSlider2.avif" className="w-100 h-100 object-fit-cover" />
                            <div className="background-text ps-4 d-flex pt-5 flex-column justify-content-center">
                                <p className='fw-bold fs-3 my-0'>
                                    Free 2-Day Tesla </p>
                                <p className='my-0'>48-Hour Tesla Rental</p>
                                <img src="/offerratting2.png" alt="not found" className='position-relative z-2 mt-3 w-25' />
                                <div className='d-flex gap-4 my-4'>
                                    <button className='btn btn-light rounded-4 font-size2'>Read More</button>
                                    <button className='btn btn-primary rounded-4 font-size2'>Book A Free Tesla</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Card 3 */}

                    <div className="landscape-card small-slider-card d-flex text-light flex-column flex-md-row shadow rounded-4 me-3">
                        <div className="video-side1 w-100 rounded-4 overflow-hidden">
                            <img src="/smallSlider3.avif" className="w-100 h-100 object-fit-cover" />
                            <div className="background-text ps-4 d-flex pt-5 flex-column justify-content-center">
                                <p className='fw-bold fs-3 my-0'>
                                    Blue Man VIP Night</p>
                                <p className='my-0'>Attractions + Dinner For Two</p>
                                <img src="/offerratting2.png" alt="not found" className='position-relative z-2 mt-3 w-25' />
                                <div className='d-flex gap-4 my-4'>
                                    <button className='btn btn-light rounded-4 font-size2'>Read More</button>
                                    <button className='btn btn-primary rounded-4 font-size2'>Book A Free Tesla</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Card 4 */}

                    <div className="landscape-card small-slider-card d-flex text-light flex-column flex-md-row shadow rounded-4 me-3">
                        <div className="video-side1 w-100 rounded-4 overflow-hidden">
                            <img src="/smallSlider4.avif" className="w-100 h-100 object-fit-cover" />
                            <div className="background-text ps-4 d-flex pt-5 flex-column justify-content-center">
                                <p className='fw-bold fs-3 my-0'>
                                    High Roller Package</p>
                                <p className='my-0'>Attractions + Dinner For Two</p>
                                <img src="/offerratting2.png" alt="not found" className='position-relative z-2 mt-3 w-25' />
                                <div className='d-flex gap-4 my-4'>
                                    <button className='btn btn-light rounded-4 font-size2'>Read More</button>
                                    <button className='btn btn-primary rounded-4 font-size2'>Book A Free Tesla</button>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
};

export default OffersSlider;
