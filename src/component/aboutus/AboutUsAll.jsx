import React from 'react'
import AboutUs from './AboutUs'
import Doctors from '../doctoers/Doctors'
import { BiHome } from 'react-icons/bi'
import { Link } from 'react-router-dom'

const AboutUsAll = () => {
    return (
        <div className='pb-5 pt-5  ' style={{
            background: "linear-gradient(135deg, #f5f8fb 0%, #e3f2fd 100%)",
            backgroundImage: "url('../../../public/images/anmation.png'), url('../../../public/images/recycle blue.png')",
            backgroundRepeat: "no-repeat, no-repeat",
            backgroundPosition: "50px 60px, 90% 60px",
            marginTop: "80px"
        }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }} >
                <h1 className='fs-1 fw-bold' style={{ color: "#1A1A2E" }}>About Our Hospital</h1>
                <div>
                    <Link to="/" className='d-flex gap-2 fs-5 px-4 mt-3 align-items-center btn' style={{ backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: "8px" }} >
                        <BiHome />
                        Back to Home</Link>
                </div>
            </div>

            <AboutUs />
            <Doctors />
        </div>
    )
}

export default AboutUsAll
