import React from "react";
import image3 from "../../../public/images/doctor.7c2bc96d67d3eba1d64a.png";
import image4 from "../../../public/images/about11.png";
import image2 from "../../../public/images/pic-3.fa689b1037dbf69567a3.jpg";
import image1 from "../../../public/images/pic-1.ad1ed7ee8284087fe9ee.jpg";
import imageAboutAnmation1 from "../../../public/images/aboutanmation.png";
import imageAboutAnmation2 from "../../../public/images/about 2 anmation.png";
import imageAboutAnmation3 from "../../../public/images/aboutanmation.png";

import { FaSyringe, FaStethoscope, FaChevronRight } from "react-icons/fa";
import { GiMedicines } from "react-icons/gi";
import { MdMedicalServices } from "react-icons/md";
import { RiNumber1, RiNumber2, RiNumber3 } from "react-icons/ri";
import "./AboutUs.css";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <section className="AboutPage">
      <img src={imageAboutAnmation2} alt="" className="imageAboutAnmation2" />
      
      <div className="container pt-4">
        <div className="row align-items-center">
          <img src={imageAboutAnmation3} alt="" className="imageAboutAnmation3" />

          {/* Images Section */}
          <div className="col-lg-6 text-center mb-4 mb-lg-0">
            <div className="row p-3">
              <div className="col-6">
                <img className="img-fluid mb-3 shadow about-image" src={image1} alt="Doctor" />
                <img className="img-fluid shadow about-image" src={image2} alt="About" />
              </div>
              <div className="col-6">
                <img className="img-fluid mb-3 shadow about-image" src={image3} alt="Doctor" />
                <img className="img-fluid shadow about-image" src={image4} alt="About" />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="col-lg-6 p-3">
            <div className="AboutAnmation">
              <p className="section-title">About Us</p>
              <img src={imageAboutAnmation1} alt="" className="imageAboutAnmation1" />
            </div>

            <h2 className="section-heading">The Perfect Place For Medical Excellence</h2>
            <p className="section-description">
              We provide specialized medical care, expert consultation, and advanced healthcare technology for comprehensive treatment and patient wellness.
            </p>

            {/* Features Grid */}
            <div className="row mt-4">
              <div className="col-md-6 col-sm-6 mb-3">
                <div className="feature-card">
                  <GiMedicines className="feature-icon" />
                  <p className="feature-text">Emergency Services</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6 mb-3">
                <div className="feature-card">
                  <MdMedicalServices className="feature-icon" />
                  <p className="feature-text">Certified Doctors</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6 mb-3">
                <div className="feature-card">
                  <FaStethoscope className="feature-icon" />
                  <p className="feature-text">Expert Professionals</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6 mb-3">
                <div className="feature-card">
                  <FaSyringe className="feature-icon" />
                  <p className="feature-text">Quality Treatment</p>
                </div>
              </div>
            </div>

            <Link to="/AboutUsAll" className="btn-read-more">
              Read More
              <FaChevronRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </div>

      {/* Working Process Section */}
      <section className="working-section">
        <div className="container">
          <p className="text-center section-title">Working Process</p>
          <h1 className="text-center section-heading">How We Work?</h1>

          <div className="row mt-5 justify-content-center">
            {/* Card 1 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="working-card">
                <div className="card-number">
                  <RiNumber1 />
                </div>
                <h4 className="card-title">Schedule Appointment</h4>
                <p className="card-description">
                  Make an appointment with our experienced doctors at a time that suits your schedule and needs.
                </p>
                <button className="card-btn">
                  View More
                  <span className="btn-arrow">
                    <FaChevronRight />
                  </span>
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="working-card working-card-featured">
                <div className="card-number">
                  <RiNumber2 />
                </div>
                <h4 className="card-title">Consult With Doctor</h4>
                <p className="card-description">
                  Discuss your health concerns with our qualified medical professionals for expert guidance.
                </p>
                <button className="card-btn card-btn-featured">
                  View More
                  <span className="btn-arrow">
                    <FaChevronRight />
                  </span>
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="working-card">
                <div className="card-number">
                  <RiNumber3 />
                </div>
                <h4 className="card-title">Receive Treatment</h4>
                <p className="card-description">
                  Complete your treatment with professional care and follow-up for optimal health recovery.
                </p>
                <button className="card-btn">
                  View More
                  <span className="btn-arrow">
                    <FaChevronRight />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AboutUs;