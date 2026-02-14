import React, { useEffect, useState } from "react";
import { FaTwitter, FaLinkedin, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BiClinic } from "react-icons/bi";
import doctoeranmation2 from "../../../public/images/recycle blue.png";
import doctoeranmation1 from "../../../public/images/anmation 3.png";
import "./Doctors.css";
import { Link } from "react-router-dom";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // استخدام API محاكي للأطباء بمعلومات أفضل
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        // تحويل البيانات لتناسب احتياجاتنا
        const doctorsData = data.slice(0, 6).map((user) => ({
          id: user.id,
          firstName: user.name.split(" ")[0],
          lastName: user.name.split(" ").slice(1).join(" "),
          specialty: getSpecialty(user.id),
          email: user.email,
          phone: user.phone,
          image: `https://i.pravatar.cc/300?img=${user.id}`,
          experience: `${5 + user.id} years`,
          rating: (4 + Math.random()).toFixed(1),
          hospital: user.company.name
        }));
        setDoctors(doctorsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // دالة لتوليد التخصصات
  const getSpecialty = (id) => {
    const specialties = [
      "Cardiologist",
      "Neurologist", 
      "Pediatrician",
      "Orthopedic Surgeon",
      "Dermatologist",
      "General Surgeon",
      "Ophthalmologist",
      "Psychiatrist"
    ];
    return specialties[id % specialties.length];
  };

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        minHeight: "60vh",
        background: "linear-gradient(135deg, #f5f8fb 0%, #e3f2fd 100%)"
      }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3" style={{ color: "#0066CC", fontSize: "18px", fontWeight: "500" }}>
            Loading our medical team...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        minHeight: "60vh",
        background: "linear-gradient(135deg, #f5f8fb 0%, #e3f2fd 100%)"
      }}>
        <div className="text-center">
          <div style={{ fontSize: "48px", color: "#FF6B35", marginBottom: "20px" }}>⚠️</div>
          <h3 style={{ color: "#1A1A2E" }}>Oops! Something went wrong</h3>
          <p style={{ color: "#666" }}>{error}</p>
          <button 
            className="btn btn-primary mt-3" 
            onClick={() => window.location.reload()}
            style={{ backgroundColor: "#0066CC", border: "none", padding: "10px 30px", borderRadius: "8px" }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="Doctors">
      <img src={doctoeranmation1} alt="decoration" className="doctoeranmation1" />
      
      <div className="container py-5">
        <div className="text-center mb-5">
          <p className="section-subtitle" style={{ 
            color: "#FF6B35", 
            fontSize: "16px", 
            fontWeight: "600",
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "10px"
          }}>
            Our Medical Team
          </p>
          <h1 className="section-heading" style={{
            color: "#1A1A2E",
            fontSize: "42px",
            fontWeight: "700",
            marginBottom: "15px"
          }}>
            Meet Our Professional Doctors
          </h1>
          <p style={{ color: "#666", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
            Our experienced medical professionals are dedicated to providing you with the highest quality healthcare
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {doctors.map((doc) => (
            <div className="col-lg-4 col-md-6 col-sm-12" key={doc.id}>
              <div className="doctor-card">
                <div className="doctor-image-wrapper">
                  <img 
                    src={doc.image} 
                    alt={`Dr. ${doc.firstName} ${doc.lastName}`} 
                    className="doctor-image"
                  />
                  <div className="rating-badge">
                    ⭐ {doc.rating}
                  </div>
                </div>

                <div className="doctor-info">
                  <h5 className="doctor-name">
                    Dr. {doc.firstName} <span className="highlight">{doc.lastName}</span>
                  </h5>

                  <p className="doctor-specialty">
                    <BiClinic style={{ marginRight: "5px" }} />
                    {doc.specialty}
                  </p>

                  <div className="doctor-details">
                    <p className="detail-item">
                      <span className="detail-label">Experience:</span> {doc.experience}
                    </p>
                    <p className="detail-item">
                      <span className="detail-label">Hospital:</span> {doc.hospital}
                    </p>
                  </div>

                  <div className="contact-info">
                    <a 
                      href={`mailto:${doc.email}`} 
                      className="contact-btn"
                      title="Send Email"
                    >
                      <MdEmail size={18} />
                      <span>Email</span>
                    </a>
                    <a 
                      href={`tel:${doc.phone.split(' ')[0]}`} 
                      className="contact-btn"
                      title="Call Doctor"
                    >
                      <FaPhone size={16} />
                      <span>Call</span>
                    </a>
                  </div>

                  <Link 
                    to={`/doctor/${doc.id}`} 
                    className="view-profile-btn"
                  >
                    View Full Profile
                  </Link>

                  <div className="social-links">
                    <a href="#" className="social-icon" title="Twitter">
                      <FaTwitter />
                    </a>
                    <a href="#" className="social-icon" title="LinkedIn">
                      <FaLinkedin />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <img src={doctoeranmation2} alt="decoration" className="doctoeranmation2" />
    </section>
  );
};

export default Doctors;