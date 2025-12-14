import React from 'react'

function Header() {
    return (
        <>
            <div className="container-fluid header header-background px-5">
                <nav className="navbar bg-body-tertiary">
                    <div className="container-fluid header-background">
                        <a className="navbar-brand"><img src="/logo.jpg" className='img-fluid' width={150} alt="image not found" /></a>
                        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse text-center" id="navbarNav">
                            <ul className="navbar-nav fs-5">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="#home">
                                        Home
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#book">
                                        Book Your Dates
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#packages">
                                        Free Packages
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        </>
    )
}

export default Header
