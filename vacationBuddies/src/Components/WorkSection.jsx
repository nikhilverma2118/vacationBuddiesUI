import React from 'react'

function WorkSection() {
    return (
        <>
            <div className="container-fluid worksection">
                <div className="row w-75 mx-auto work-heading">
                    <div className="card rounded-4 d-flex align-items-center p-4 border-0">
                        <div className="card-body ">
                            <h3 className="card-title fw-bold m-0">How it</h3>
                            <h3 className="card-title fw-bold m-0 text-primary">Work</h3>
                        </div>

                        {/* start card 1 */}
                        <div className="card card1 p-3 border-top-0" data-aos="fade-right" style={{ width: "25rem" }}>
                            <div className="circle"  data-aos="fade-up">1</div>
                            <h4 className='mb-5 text-center mx-auto w-75'><span className='text-primary' >Choose Your Dream <br /> Package</span> to Kickstart Your Vegas Journey!</h4>
                            <img src="/workimg1.gif" className="card-img-top" height={200} alt="..." />
                            <div className="card-body">
                                <p className="card-text font-size3">
                                    Select from our exclusive packages, offering a variety of premium attractions and dining experiences - all at zero cost to you, with no hidden fees or commitments. It's all free!
                                </p>
                            </div>
                        </div>

                        {/* start card 2 */}
                        <div className="card  card1 p-3 mt-5" data-aos="fade-left" style={{ width: "25rem" }}>
                            <div className="circle">2</div>
                            <h4 className='mb-5 text-center mx-auto w-75'><span className='text-primary'>
                                Confirm Your Contact Info -</span> No Payment Required!</h4>
                            <img src="/workimg2.gif"  card1 className="card-img-top" height={200} alt="..." />
                            <div className="card-body">
                                <p className="card-text font-size3">
                                    Complete our quick sign up form with just your name and phone number.  Your details are secure and used solely to confirm your hotel reservation.
                                </p>
                            </div>
                        </div>

                        {/* start card 3 */}
                        <div className="card card1  p-3 mt-5" data-aos="fade-right" style={{ width: "25rem" }}>
                            <div className="circle">3</div>
                            <h4 className='mb-5 text-center mx-auto w-75'><span className='text-primary'>Attend A Guided Resort Tour and </span> Unlock Free Rewards!</h4>
                            <img src="/workimg3.gif" className="card-img-top" height={200} alt="..." />
                            <div className="card-body">
                                <p className="card-text font-size3">
                                    Attend a tour at one of our featured Las Vegas resorts and receive your selected gift package. There's no obligation to buy, sign, or join anything. Just show up to claim your gift package - no strings attached!
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className='im-point w-75 fs-2'data-aos="fade-left">
                    It's really that simple!
                </div>
                <div className='im-point2 w-50 end-0 fs-4 '>
                    <div className="d-flex my-4 align-items-center" data-aos="fade-up">
                        <span className=" right-icon me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span >
                            No hidden fees
                        </span>
                    </div>
                    <div className="d-flex my-4 align-items-center " data-aos="fade-up">
                        <span className=" right-icon me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span>
                            Exceptional Guest Service
                        </span>
                    </div>
                    <div className="d-flex my-4 align-items-center" data-aos="fade-up">
                        <span className=" right-icon me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span>
                            Premium Partners
                        </span>
                    </div>
                    <div className="d-flex my-4 align-items-center" data-aos="fade-up">
                        <span className=" right-icon me-2"><i class="fa-solid fa-circle-check"></i></span>
                        <span>
                            Effortless Booking
                        </span>
                    </div>
                    <button className="btn im-point-btn btn-primary fs-6 reserve-btn w-50 rounded-pill fw-bold">
                        Back Package
                    </button>
                </div>

            </div>
        </>
    )
}

export default WorkSection
