import React, { useEffect, useState } from "react";
import imagescart from "../../../public/images/pic-3.fa689b1037dbf69567a3.jpg";
import { FaAngleRight } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import "./LastNews.css";

const LatestNews = () => {


  const [news, setnewd] = useState([]);

  useEffect(() => {
    fetch("https://newsapi.org/v2/everything?q=health&language=en&sortBy=publishedAt&pageSize=9&apiKey=d448329812b944a59b7061f6b8508e00")
      .then((res) => res.json())
      .then((data) => setnewd(data.articles || []))
      .catch((err) => console.error(err));
  }, []);

  if (news.length === 0) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "50vh " }}>
        <div className="spinner-border " role="status">
          <span className="sr-only"> </span>
        </div>
      </div>
    );
  }





  return (
    <div className="LatestNews py-5 bg-light pb-5">
      <div className="container">
        <div className="text-center">
          <h3 style={{ color: "#FF6B35", fontWeight: "600", fontSize: "18px", marginBottom: "10px" }}>Latest News & Updates</h3>
          <h1 style={{ color: "#1A1A2E", fontWeight: "700", fontSize: "40px" }}>Our Latest Health News</h1>
        </div>
        <div className="row mt-4 mb-3 px-3"
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* Card 1 */}
          {news.map((lastnews) => (
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={lastnews.id}>
              <div className=" text-center card shadow-sm border-1 p-0" style={{ display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "20px" }}>
                <img
                  src={lastnews.urlToImage}
                  className="card-img-top"
                  alt="Doctor"
                  style={{ height: "250px", padding: "0", borderRadius: "20px 20px 0 0" }}
                />
                <div className="d-flex gap-5 align-items-center  p-3">
                  <div className="gap-3 d-flex" style={{ alignItems: "center" }}>

                    <p className="mb-0 fw-bold" style={{ whiteSpace: "nowrap", fontSize: "14px" }}  >
                      Source:
                      <span style={{ color: "#FF6B35", fontWeight: "600" }} > {lastnews?.source?.name || "Unknown"}</span>
                    </p>

                  </div>
                  <p style={{ color: "#0066CC", fontSize: "13px" }} className="mb-0 fw-bold d-flex align-items-center gap-2">
                    📅 {new Date(lastnews.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="card-body mt-0 pt-0">
                  <h5 className="card-title">{lastnews.title}</h5>
                  <p className="card-text">
                    {lastnews.description.slice(0, 130)}...
                  </p>
                  <div className="d-flex align-items-center justify-content-center">
                    <a href={lastnews.url} target="_blank" rel="noopener noreferrer" className="btn d-flex align-items-center gap-2" style={{ backgroundColor: "#FF6B35", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", textDecoration: "none", transition: "all 0.3s ease" }}>
                      Read More
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: "5px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "rgba(255,255,255,0.3)"
                        }}
                      >
                        <FaAngleRight size={16} />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default LatestNews;
