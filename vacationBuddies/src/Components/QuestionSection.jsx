import React from 'react'

function QuestionSection() {
    return (
        <>
            <div className="container-fluid worksection1">
                <div className="row w-75 mx-auto work-heading">
                    <div className="card rounded-4 d-flex align-items-center p-4 border-0">
                        <div className="card-body ">
                            <h3 className="card-title fw-bold m-0" data-aos="zoom-in">Frequently Asked</h3>
                            <h3 className="card-title fw-bold m-0 text-primary text-center" data-aos="zoom-in">Questions</h3>
                        </div>

                        {/* card 1 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">Is this stuff really free? <span className='text-primary'>What's the catch?</span></h5>
                                <p className="card-text my-4 font-size3">
                                    Yes, all packages have no hidden fees. All we ask in return is for you to attend a presentation at a partner Vegas resort, with no obligations to purchase anything to receive your gifts.
                                </p>
                            </div>
                        </div>

                        {/* card 2 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">What do I need to do to get started?</h5>
                                <p className="card-text my-4 font-size3">
                                    To get started, simply select a package from our offerings and complete the quick sign-up form. No payment info is needed - just your name, email and phone number. We'll only use it for reservation purposes.                                </p>
                            </div>
                        </div>

                        {/* card 3 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">What is the guided tour?<span className='text-primary'>What's the catch?</span></h5>
                                <p className="card-text my-4 font-size3">
                                    Yes, all packages have no hidden fees. All we ask in return is for you to attend a presentation at a partner Vegas resort, with no obligations to purchase anything to receive your gifts.
                                </p>
                            </div>
                        </div>

                        {/* card 4 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">Is this stuff really free? <span className='text-primary'>What can I expect?</span></h5>
                                <p className="card-text my-4 font-size3">
                                    The guided tour is an informative visit to one of our partner resorts. You'll learn about the resort's amenities and offerings to save money on your next hotel stay. There's no obligation to buy, sign, or join anything.
                                </p>
                            </div>
                        </div>

                        {/* card 5 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">
                                    Can I choose the date and time of my tour?</h5>
                                <p className="card-text my-4 font-size3">
                                    Yes, we offer flexible scheduling options and will help find the best day and time availability for you.
                                </p>
                            </div>
                        </div>

                        {/* card 6 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">What if I need  <span className='text-primary'>more show tickets or vouchers?
                                </span></h5>
                                <p className="card-text my-4 font-size3">
                                    Have more guests? Our friendly concierge is here to help. For participating you'll receive exclusive access to purchase our show tickets, dinner vouchers, and more at our wholesale prices.
                                </p>
                            </div>
                        </div>

                        {/* card 6 */}
                        <div className="card text-center w-75 border-0  my-3">
                            <div className="card-body" data-aos="zoom-in">
                                <h5 className="card-title fw-bold">What if I have more questions?</h5>
                                <p className="card-text my-4 font-size3">
                                    Our local team of Vacation Buddies are based here in Las Vegas and are available to assist you by phone seven days per week, from 9am-6pm PST.
                                </p>
                            </div>
                        </div>

                        <button className="btn font-size2 btn-primary reserve-btn w-50 rounded-pill fw-bold">
                            Back to packages
                        </button>

                        <h4 className='my-5'>
                            We're the <span className='text-primary'>best buddies</span> your vacation could have.
                        </h4>
                    </div>
                </div>
                
            </div >
        </>
    )
}

export default QuestionSection
