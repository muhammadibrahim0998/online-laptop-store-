import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaWhatsapp,
  FaEnvelope,
  FaFacebook,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <>
      {/* Contact Section */}
      <section className="py-5 bg-light">
        <div className="container">
          {/* Title */}
          <div className="text-center mb-5">
            <h1 className="fw-bold display-5">Contact Us</h1>
            <p className="lead text-muted">
              Get in touch with us through any of the following platforms.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="row g-4 justify-content-center">
            {/* WhatsApp */}
            <div className="col-12 col-md-4">
              <div className="card shadow-sm border-0 text-center h-100">
                <div className="card-body">
                  <FaWhatsapp size={40} className="text-success mb-3" />
                  <h5 className="card-title">WhatsApp</h5>
                  <p className="card-text">
                    <a
                      href="https://wa.me/923069578493"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-dark"
                    >
                      0306-9578493
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="col-12 col-md-4">
              <div className="card shadow-sm border-0 text-center h-100">
                <div className="card-body">
                  <FaEnvelope size={40} className="text-primary mb-3" />
                  <h5 className="card-title">Email</h5>
                  <p className="card-text">
                    <a
                      href="mailto:ibrahim1530388@gmail.com"
                      className="text-decoration-none text-dark"
                    >
                      ibrahim1530388@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Facebook */}
            <div className="col-12 col-md-4">
              <div className="card shadow-sm border-0 text-center h-100">
                <div className="card-body">
                  <FaFacebook size={40} className="text-primary mb-3" />
                  <h5 className="card-title">Facebook</h5>
                  <p className="card-text">
                    <a
                      href="https://facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-dark"
                    >
                      Visit our Facebook Page
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="mt-5 text-center">
            <h3 className="fw-bold mb-3">
              <FaMapMarkerAlt className="text-danger mb-1" /> Our Location
            </h3>
            <div className="ratio ratio-16x9 shadow-sm border">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.9446278885017!2d72.82593131476353!3d34.00540618061674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAwJzE5LjUiTiA3MsKwNDknMzIuMiJF!5e0!3m2!1sen!2s!4v1632485512333!5m2!1sen!2s"
                width="100%"
                height="300"
                allowFullScreen=""
                loading="lazy"
                style={{ border: 0 }}
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-3 mt-5">
        <div className="container text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Laptop Store | All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Contact;
