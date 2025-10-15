import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Home() {
  return (
    <>
      {/* ✅ Hero Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-md-start text-center">
              <h1 className="display-4 fw-bold mb-3">
                Welcome to the{" "}
                <span className="text-primary">Laptop Store</span>!
              </h1>
              <p className="lead mb-4">
                Your one-stop shop for the latest and greatest laptops.
              </p>
              <button className="btn btn-primary btn-lg">
                <i className="bi bi-cart-fill me-2"></i> Shop Now
              </button>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1716681865413-acb8879192d7?w=800&auto=format&fit=crop&q=80"
                alt="Laptops"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-lg-8 mx-auto">
              <p className="fs-5">
                Explore our wide range of products and find the perfect laptop
                for your needs — whether you're a student, gamer, or
                professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 💻 Products Section */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">Our Featured Laptops</h2>
          <div className="row">
            {[
              {
                title: "Gaming Beast",
                price: "$1,499",
                img: "https://images.unsplash.com/photo-1605988177955-9e58df5fed05?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzh8fGxhcHRvcCUyMHBpYyUyMGZvciUyMHdlYnNpdGV8ZW58MHx8MHx8fDA%3D",
              },
              {
                title: "Ultra Portable",
                price: "$1,099",
                img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80",
              },
              {
                title: "Business Pro",
                price: "$1,299",
                img: "https://images.unsplash.com/photo-1716681863725-18c5362a0a50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxhcHRvcCUyMHBpYyUyMGZvciUyMHdlYnNpdGV8ZW58MHx8MHx8fDA%3D",
              },
            ].map((product, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={product.img}
                    className="card-img-top"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text text-muted">{product.price}</p>
                    <button className="btn btn-outline-primary">
                      <i className="bi bi-cart"></i> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🧍 Testimonials Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">What Our Customers Say</h2>
          <div className="row">
            {[
              {
                name: "Ahmad Khan",
                text: "The laptop I bought is amazing. Smooth performance and fast delivery!",
              },
              {
                name: "Sara Bibi",
                text: "Great customer service and excellent product quality. Highly recommended.",
              },
              {
                name: "Zubair Ullah",
                text: "Best laptop store! I got exactly what I needed for work and gaming.",
              },
            ].map((review, i) => (
              <div className="col-md-4 mb-4" key={i}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <i className="bi bi-chat-quote-fill text-primary fs-1 mb-3"></i>
                    <p className="card-text">"{review.text}"</p>
                    <h6 className="fw-bold mt-3">{review.name}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🦶 Footer Section */}
      <footer className="bg-dark text-light py-4">
        <div className="container text-center">
          <div className="mb-3">
            <a href="#" className="text-light me-3">
              <i className="bi bi-facebook fs-4"></i>
            </a>
            <a href="#" className="text-light me-3">
              <i className="bi bi-twitter fs-4"></i>
            </a>
            <a href="#" className="text-light">
              <i className="bi bi-instagram fs-4"></i>
            </a>
          </div>
          <p className="mb-0">
            © {new Date().getFullYear()} Laptop Store. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Home;
