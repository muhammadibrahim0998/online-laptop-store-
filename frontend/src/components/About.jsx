import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// 📌 Image Data with Title & Description
const laptopGallery = [
  {
    img: "https://images.unsplash.com/photo-1629741422325-fd7cb752495a?w=500&auto=format&fit=crop&q=60",
    title: "Premium Work Laptop",
    desc: "Perfect for professionals who need power and portability.",
  },
  {
    img: "https://media.istockphoto.com/id/2226594797/photo/asian-businesswoman-working-with-laptop-and-documents-at-office-desk.webp?a=1&b=1&s=612x612&w=0&k=20&c=Mmg7jcJ5VVVoL-Ex9spGoyDGU-4oh2hZPviUdvX7tto=",
    title: "Business Performance",
    desc: "Built for seamless multitasking and office work.",
  },
  {
    img: "https://images.unsplash.com/photo-1650750018363-ff7ffe460f4b?w=500&auto=format&fit=crop&q=60",
    title: "Gaming Beast",
    desc: "High-performance gaming laptop with RGB and cooling.",
  },
  {
    img: "https://media.istockphoto.com/id/2160397917/photo/young-man-creative-designer-of-ux-ui-development-mobile-phone-application-design-and-software.webp?a=1&b=1&s=612x612&w=0&k=20&c=y-fwVyCzD0I0Wy44yyEGqF3cn_cpyYlFO9PR5noEE1U=",
    title: "Creative Studio",
    desc: "Ideal for designers and video editors.",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1733317312273-a37561012283?w=500&auto=format&fit=crop&q=60",
    title: "Ultra Slim Notebook",
    desc: "Lightweight design for students and travelers.",
  },
  {
    img: "https://images.unsplash.com/photo-1619943927316-5e1d83ecef0c?w=500&auto=format&fit=crop&q=60",
    title: "Productivity Partner",
    desc: "Perfect balance of performance and battery life.",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1754404025529-8961df8c7380?w=500&auto=format&fit=crop&q=60",
    title: "Next-Gen Laptop",
    desc: "Engineered with the latest generation processors.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681865413-acb8879192d7?w=500&auto=format&fit=crop&q=60",
    title: "Modern Workspace",
    desc: "Elegant laptop for modern work environments.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681864533-9b0ceaa2e4e7?w=500&auto=format&fit=crop&q=60",
    title: "Lightweight Laptop",
    desc: "Designed for comfort and mobility.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681863725-18c5362a0a50?w=500&auto=format&fit=crop&q=60",
    title: "Performance Pro",
    desc: "Perfect for demanding applications and multitasking.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681863938-e32d550f6776?w=500&auto=format&fit=crop&q=60",
    title: "Elegant Design",
    desc: "Stylish laptop built with premium materials.",
  },
  {
    img: "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?w=500&auto=format&fit=crop&q=60",
    title: "High-Speed Connectivity",
    desc: "Stay connected with advanced networking support.",
  },
  {
    img: "https://images.unsplash.com/photo-1629741422325-fd7cb752495a?w=500&auto=format&fit=crop&q=60",
    title: "Premium Work Laptop",
    desc: "Perfect for professionals who need power and portability.",
  },
  {
    img: "https://media.istockphoto.com/id/2226594797/photo/asian-businesswoman-working-with-laptop-and-documents-at-office-desk.webp?a=1&b=1&s=612x612&w=0&k=20&c=Mmg7jcJ5VVVoL-Ex9spGoyDGU-4oh2hZPviUdvX7tto=",
    title: "Business Performance",
    desc: "Built for seamless multitasking and office work.",
  },
  {
    img: "https://images.unsplash.com/photo-1650750018363-ff7ffe460f4b?w=500&auto=format&fit=crop&q=60",
    title: "Gaming Beast",
    desc: "High-performance gaming laptop with RGB and cooling.",
  },
  {
    img: "https://media.istockphoto.com/id/2160397917/photo/young-man-creative-designer-of-ux-ui-development-mobile-phone-application-design-and-software.webp?a=1&b=1&s=612x612&w=0&k=20&c=y-fwVyCzD0I0Wy44yyEGqF3cn_cpyYlFO9PR5noEE1U=",
    title: "Creative Studio",
    desc: "Ideal for designers and video editors.",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1733317312273-a37561012283?w=500&auto=format&fit=crop&q=60",
    title: "Ultra Slim Notebook",
    desc: "Lightweight design for students and travelers.",
  },
  {
    img: "https://images.unsplash.com/photo-1619943927316-5e1d83ecef0c?w=500&auto=format&fit=crop&q=60",
    title: "Productivity Partner",
    desc: "Perfect balance of performance and battery life.",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1754404025529-8961df8c7380?w=500&auto=format&fit=crop&q=60",
    title: "Next-Gen Laptop",
    desc: "Engineered with the latest generation processors.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681865413-acb8879192d7?w=500&auto=format&fit=crop&q=60",
    title: "Modern Workspace",
    desc: "Elegant laptop for modern work environments.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681864533-9b0ceaa2e4e7?w=500&auto=format&fit=crop&q=60",
    title: "Lightweight Laptop",
    desc: "Designed for comfort and mobility.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681863725-18c5362a0a50?w=500&auto=format&fit=crop&q=60",
    title: "Performance Pro",
    desc: "Perfect for demanding applications and multitasking.",
  },
  {
    img: "https://images.unsplash.com/photo-1716681863938-e32d550f6776?w=500&auto=format&fit=crop&q=60",
    title: "Elegant Design",
    desc: "Stylish laptop built with premium materials.",
  },
  {
    img: "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?w=500&auto=format&fit=crop&q=60",
    title: "High-Speed Connectivity",
    desc: "Stay connected with advanced networking support.",
  },
];

function About() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        {/* Title Section */}
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">About Our Laptop Store</h1>
          <p className="lead text-muted">
            Welcome to <strong>Laptop Store</strong> — your trusted destination
            for premium laptops. We provide powerful, stylish, and reliable
            devices for every need: business, gaming, and education.
          </p>
        </div>

        {/* Image Grid with Info */}
        <div className="row g-4">
          {laptopGallery.map((item, index) => (
            <div className="col-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={item.img}
                  alt={item.title}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="fw-bold">{item.title}</h6>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="mt-5 text-center">
          <p className="fs-5">
            Our mission is to deliver cutting-edge laptops with exceptional
            service. Whether you're a gamer, creative, or entrepreneur — we help
            you choose the **perfect machine** to power your dreams.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
