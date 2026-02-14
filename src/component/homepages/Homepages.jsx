import React from 'react'
import "./Homepages.css"
import imageshomepage from '../../../public/images/doctor.7c2bc96d67d3eba1d64a.png';
import images1 from '../../../public/images/download.png';
import images2 from '../../../public/images/anmation.png';

const Homepages = () => {
    return (
        <section className="homepage" >
            <div className="container position-relative">
                <img className='images1' src={images1} alt="background animation" />
                <img className='images2' src={images2} alt="background animation" />

                <div className="row d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
                    <div className="col-lg-6 col-md-12 col-sm-12 text-lg-start py-md-5 py-sm-5 d-flex flex-column justify-content-center">
                        <p className='fw-bold fs-2 section-title' style={{ color: "#FF6B35", marginBottom: "15px" }}>We Provide All Health Care Solutions</p>
                        <h1 className='fw-bold section-heading' style={{ color: "#1A1A2E", marginBottom: "20px" }}>Protect Your Health And Take Care Of Your Well-Being</h1>
                        <button className='btn btn-primary align-self-start mt-3 px-4 py-2 fs-5'>Learn More</button>
                    </div>
                    <div className="homepage-image col-lg-6 col-md-12 col-sm-12 text-center">
                        <img src={imageshomepage} alt="Doctor" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Homepages;
