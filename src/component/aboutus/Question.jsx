 import React, { useState } from 'react'
import { BiHome } from 'react-icons/bi'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Question = () => {
  const [openCards, setOpenCards] = useState({})

  const toggleCard = (index) => {
    setOpenCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const faqData = [
    {
      id: 1,
      question: "How can doctors ease my pain?",
      answer: "Our experienced doctors use advanced pain management techniques and personalized treatment plans to ease your discomfort and improve your quality of life."
    },
    {
      id: 2,
      question: "What are the benefits of consulting a specialist?",
      answer: "Consulting a specialist provides expert diagnosis, specialized treatment options, and personalized care that addresses your specific health concerns with precision and expertise."
    },
    {
      id: 3,
      question: "How do I schedule an appointment?",
      answer: "You can schedule an appointment by contacting our hospital directly through phone, email, or visiting our website. Our staff will assist you in finding the best time for your visit."
    },
    {
      id: 4,
      question: "What insurance do you accept?",
      answer: "We accept most major insurance plans. Please contact our billing department for specific information about your insurance coverage and payment options."
    },
    {
      id: 5,
      question: "Are emergency services available 24/7?",
      answer: "Yes, our emergency department is available round the clock, every day of the week. We are prepared to handle urgent medical situations at any time."
    },
    {
      id: 6,
      question: "What should I bring to my appointment?",
      answer: "Please bring your insurance card, photo ID, and any relevant medical records, prescriptions, or test results from previous healthcare providers."
    }
  ]

  return (
    <div
      className="pb-5 pt-5"
      style={{
        background: "linear-gradient(135deg, #f5f8fb 0%, #e3f2fd 100%)",
        backgroundImage: "url('../../../public/images/anmation.png'), url('../../../public/images/recycle blue.png')",
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundPosition: "50px 60px, 90% 60px",
        marginTop: "80px"
      }}
    >
      <div
        className="text-center mb-5 mt-3"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
      >
        <h1 className="fs-1 fw-bold" style={{ color: "#1A1A2E", marginBottom: "10px" }}>
          Frequently Asked Questions
        </h1>
        <p style={{ color: "#666", fontSize: "16px" }}>Find answers to common questions about our services</p>
        <Link to="/" className="d-flex align-items-center gap-2 btn btn fs-5 px-4 mt-3" style={{ backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: "8px" }}>
          <BiHome />
          Back to Home
        </Link>
      </div>

      <div className="container mt-5">
        <div className="row gy-4">
          {faqData.map((faq) => (
            <div className="col-lg-6 col-md-6" key={faq.id}>
              <div
                className="p-4"
                style={{
                  backgroundColor: openCards[faq.id] ? "#FF6B35" : "#fff",
                  borderRadius: "15px",
                  transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: openCards[faq.id] ? "0 8px 20px rgba(255, 107, 53, 0.2)" : "0 4px 12px rgba(0, 102, 204, 0.1)",
                  border: "1px solid " + (openCards[faq.id] ? "#FF6B35" : "#E3F2FD"),
                  cursor: "pointer"
                }}
              >
                <div className="d-flex align-items-center justify-content-between" onClick={() => toggleCard(faq.id)}>
                  <h5 style={{ color: openCards[faq.id] ? "#fff" : "#1A1A2E", fontWeight: "600", margin: "0" }}>
                    {faq.question}
                  </h5>
                  <div style={{ fontSize: "20px", minWidth: "30px" }}>
                    {openCards[faq.id] ?
                      <FaMinus style={{ color: "white" }} /> :
                      <FaPlus style={{ color: "#0066CC" }} />
                    }
                  </div>
                </div>
                {openCards[faq.id] && (
                  <p className="mt-3" style={{ color: "#fff", lineHeight: "1.6" }}>
                    {faq.answer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Question