import React from "react";
import { Container, Card } from "react-bootstrap";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-simple">
      <Container>
        <Card className="contact-simple-card">
          <Card.Body>
            <h2 className="contact-heading">Contact Us</h2>
            <p className="contact-text">
              If you have any queries or need assistance, feel free to reach out to us anytime.
            </p>

            <div className="contact-info">
              <div className="info-item">
                <FaEnvelope className="icon" />
                <div>
                  <strong>Email</strong>
                  <p>abc@gmail.com</p>
                </div>
              </div>

              <div className="info-item">
                <FaPhoneAlt className="icon" />
                <div>
                  <strong>Phone</strong>
                  <p>+91 9828736833</p>
                </div>
              </div>

              <div className="info-item">
                <FaMapMarkerAlt className="icon" />
                <div>
                  <strong>Address</strong>
                  <p>Delhi, India</p>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </Container>

      {/* Inline Styling */}
      <style jsx="true">{`
        .contact-simple {
          background: linear-gradient(120deg, #e3f2fd, #ffffff);
          padding: 0rem 2rem;
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-simple-card {
          background: #fff;
          border: none;
          border-radius: 15px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          padding: 3rem;
          max-width: 600px;
          text-align: center;
        }

        .contact-heading {
          color: #004aad;
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .contact-text {
          color: #555;
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: center;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .info-item .icon {
          color: #0077cc;
          font-size: 1.6rem;
        }

        .info-item p {
          margin: 0;
          color: #333;
        }

        @media (max-width: 768px) {
          .contact-simple-card {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Contact;
