import React from 'react'
import { BiHome } from 'react-icons/bi'
import { Link } from 'react-router-dom'

const TeamUs = () => {
  return (
    <div className='pb-5 pt-5 ' style={{
      background: "linear-gradient(135deg, #f5f8fb 0%, #e3f2fd 100%)",
      backgroundImage: "url('../../../public/images/anmation 3.png'), url('../../../public/images/recycle.png ')",
      backgroundRepeat: "no-repeat, no-repeat",
      backgroundPosition: "50px 60px, 90% 60px",
      marginTop: "80px"
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }} >
        <h1 className='fs-1 fw-bold' style={{ color: "#1A1A2E" }}>Our Team</h1>
        <div>
          <Link to="/" className='d-flex gap-2 fs-5 px-4 mt-3 align-items-center btn' style={{ backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: "8px" }} >
            <BiHome /> Back to Home
          </Link>
        </div>
      </div>
      <div className='container mt-5'>
        <div className='row'>
          <p style={{ color: "#555", fontSize: "16px", textAlign: "center", lineHeight: "1.8" }}>
            Our dedicated team of healthcare professionals is committed to providing exceptional medical services. With years of experience and cutting-edge technology, we ensure the best care for our patients.
          </p>
        </div>
      </div>
    </div>
  )
}

export default TeamUs
