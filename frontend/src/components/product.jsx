import React, { useState, useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { CartContext } from "../context/CartContext";

// 🖼️ ټول عکسونه Import
import Img1 from "../../public/images/laptop1.webp";
import Img2 from "../../public/images/laptop2.avif";
import Img3 from "../../public/images/laptop3.avif";
import Img4 from "../../public/images/laptop4.avif";
import Img5 from "../../public/images/laptop5.avif";
import Img6 from "../../public/images/laptop6.avif";
import Img7 from "../../public/images/laptop7.avif";
import Img8 from "../../public/images/laptop8.avif";
import Img9 from "../../public/images/laptop9.webp";
import Img10 from "../../public/images/laptop10.webp";
import Img11 from "../../public/images/laptop11.webp";
import Img12 from "../../public/images/laptop12.webp";
import Img13 from "../../public/images/laptop13.jfif";
import Img14 from "../../public/images/laptop14.jfif";
import Img15 from "../../public/images/laptop15.jfif";
import Img16 from "../../public/images/laptop16.jfif";
import Img17 from "../../public/images/laptop17.jfif";
import Img18 from "../../public/images/laptop18.jfif";
import Img19 from "../../public/images/laptop19.jfif";
import Img20 from "../../public/images/laptop20.jpg";
import Img21 from "../../public/images/laptop21.jpg";
import Img22 from "../../public/images/laptop22.jpg";
import Img23 from "../../public/images/laptop23.jpg";
import Img24 from "../../public/images/laptop24.jpg";
import Img25 from "../../public/images/laptop25.jpg";
import Img26 from "../../public/images/laptop26.jpg";
import Img27 from "../../public/images/laptop27.jpg";
import Img28 from "../../public/images/laptop28.jpg";
import Img29 from "../../public/images/laptop29.jpg";
import Img30 from "../../public/images/laptop30.jpg";

function Product() {
  const categories = ["Gaming", "Business", "Student"];
  const { addToCart } = useContext(CartContext);
  const [filter, setFilter] = useState("All");

  // 📌 Products Array — د هر عکس لپاره یو object
  const [products] = useState([
    {
      id: 1,
      title: "Gaming Laptop 1",
      category: "Gaming",
      price: "$1,299",
      img: Img1,
    },
    {
      id: 2,
      title: "Business Laptop 1",
      category: "Business",
      price: "$1,199",
      img: Img2,
    },
    {
      id: 3,
      title: "Student Laptop 1",
      category: "Student",
      price: "$899",
      img: Img3,
    },
    {
      id: 4,
      title: "Gaming Laptop 2",
      category: "Gaming",
      price: "$1,499",
      img: Img4,
    },
    {
      id: 5,
      title: "Business Laptop 2",
      category: "Business",
      price: "$1,399",
      img: Img5,
    },
    {
      id: 6,
      title: "Student Laptop 2",
      category: "Student",
      price: "$950",
      img: Img6,
    },
    {
      id: 7,
      title: "Gaming Laptop 3",
      category: "Gaming",
      price: "$1,599",
      img: Img7,
    },
    {
      id: 8,
      title: "Business Laptop 3",
      category: "Business",
      price: "$1,250",
      img: Img8,
    },
    {
      id: 9,
      title: "Student Laptop 3",
      category: "Student",
      price: "$899",
      img: Img9,
    },
    {
      id: 10,
      title: "Gaming Laptop 4",
      category: "Gaming",
      price: "$1,699",
      img: Img10,
    },
    {
      id: 11,
      title: "Business Laptop 4",
      category: "Business",
      price: "$1,350",
      img: Img11,
    },
    {
      id: 12,
      title: "Student Laptop 4",
      category: "Student",
      price: "$950",
      img: Img12,
    },
    {
      id: 13,
      title: "Gaming Laptop 5",
      category: "Gaming",
      price: "$1,799",
      img: Img13,
    },
    {
      id: 14,
      title: "Business Laptop 5",
      category: "Business",
      price: "$1,450",
      img: Img14,
    },
    {
      id: 15,
      title: "Student Laptop 5",
      category: "Student",
      price: "$975",
      img: Img15,
    },
    {
      id: 16,
      title: "Gaming Laptop 6",
      category: "Gaming",
      price: "$1,899",
      img: Img16,
    },
    {
      id: 17,
      title: "Business Laptop 6",
      category: "Business",
      price: "$1,550",
      img: Img17,
    },
    {
      id: 18,
      title: "Student Laptop 6",
      category: "Student",
      price: "$999",
      img: Img18,
    },
    {
      id: 19,
      title: "Gaming Laptop 7",
      category: "Gaming",
      price: "$1,999",
      img: Img19,
    },
    {
      id: 20,
      title: "Business Laptop 7",
      category: "Business",
      price: "$1,600",
      img: Img20,
    },
    {
      id: 21,
      title: "Student Laptop 7",
      category: "Student",
      price: "$1,050",
      img: Img21,
    },
    {
      id: 22,
      title: "Gaming Laptop 8",
      category: "Gaming",
      price: "$2,099",
      img: Img22,
    },
    {
      id: 23,
      title: "Business Laptop 8",
      category: "Business",
      price: "$1,650",
      img: Img23,
    },
    {
      id: 24,
      title: "Student Laptop 8",
      category: "Student",
      price: "$1,099",
      img: Img24,
    },
    {
      id: 25,
      title: "Gaming Laptop 9",
      category: "Gaming",
      price: "$2,150",
      img: Img25,
    },
    {
      id: 26,
      title: "Business Laptop 9",
      category: "Business",
      price: "$1,700",
      img: Img26,
    },
    {
      id: 27,
      title: "Student Laptop 9",
      category: "Student",
      price: "$1,150",
      img: Img27,
    },
    {
      id: 28,
      title: "Gaming Laptop 10",
      category: "Gaming",
      price: "$2,250",
      img: Img28,
    },
    {
      id: 29,
      title: "Business Laptop 10",
      category: "Business",
      price: "$1,750",
      img: Img29,
    },
    {
      id: 30,
      title: "Student Laptop 10",
      category: "Student",
      price: "$1,199",
      img: Img30,
    },
  ]);

  const filteredProducts =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.title} added to cart ✅`);
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">Our Laptops Collection</h1>
          <p className="lead">Choose from a wide variety of premium laptops</p>
        </div>

        {/* Filter Buttons */}
        <div className="text-center mb-4">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn me-2 mb-2 ${
                filter === cat ? "btn-primary" : "btn-outline-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="row">
          {filteredProducts.map((product) => (
            <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.img}
                  alt={product.title}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="text-muted mb-3">{product.price}</p>
                  <button
                    className="btn btn-sm btn-outline-primary mt-auto w-100"
                    onClick={() => handleAddToCart(product)}
                  >
                    <i className="bi bi-cart-plus"></i> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-5">
            <p className="lead text-muted">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Product;
