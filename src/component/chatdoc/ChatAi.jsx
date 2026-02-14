import React, { useEffect, useState } from 'react';

const ChatAi = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/users?limit=12')
      .then(res => res.json())
      .then(data => setDoctors(data.users))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container my-4" style={{ marginTop: "100px" }}>
      <h1 className="text-center mb-4" style={{ color: "#1A1A2E", fontWeight: "700" }}>Our Healthcare Team</h1>
      <div className="row">
        {doctors.map((doctor, index) => (
          <div className="col-md-4" key={index}>
            <div className="card mb-4 shadow-sm" style={{ borderRadius: "15px", border: "1px solid #E3F2FD", transition: "all 0.3s ease" }}>
              <img src={doctor.image} className="card-img-top" alt={doctor.firstName} style={{ height: "250px", objectFit: "cover", borderRadius: "15px 15px 0 0" }} />
              <div className="card-body">
                <h5 className="card-title" style={{ color: "#1A1A2E", fontWeight: "600" }}>Dr. {doctor.firstName} {doctor.lastName}</h5>
                <p className="card-text" style={{ color: "#666" }}>
                  Email: {doctor.email}<br />
                  Phone: {doctor.phone}
                </p>
                <button className="btn" style={{ backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: "8px" }}>Book Appointment</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatAi;
