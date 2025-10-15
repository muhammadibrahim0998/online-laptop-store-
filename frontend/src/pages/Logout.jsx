import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");
    alert("🚪 You have been logged out!");
    navigate("/");
  }, [navigate]);

  return (
    <section className="py-5 text-center">
      <div className="container">
        <h1>Logging out...</h1>
      </div>
    </section>
  );
}

export default Logout;
