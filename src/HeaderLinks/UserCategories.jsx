import React, { useState } from "react";
import "./UserCategories.css";
import Header from "../User/Header";
// import Footer from "../User/Footer";

function UserCategories() {
  const [categories] = useState([
    {
      category: "Breakfast",
      description: "Morning recipes to start your day ☀️",
      img: "https://plus.unsplash.com/premium_photo-1663840277579-ff6147963ce7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9ybmluZyUyMGJyZWFrZmFzdHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      category: "Lunch",
      description: "Delicious afternoon meals 🍲",
      img: "https://c.ndtvimg.com/2023-03/jkjmemsg_lunch-box-_625x300_13_March_23.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886",
    },
    {
      category: "Dinner",
      description: "Hearty evening dishes 🍛",
      img: "https://media.istockphoto.com/id/868408746/photo/assorted-indian-dish.jpg?s=612x612&w=0&k=20&c=XLsAk571Z2kEe_x6TnXWSzsG95-2agp-TcYswQrKHuo=",
    },
    {
      category: "Desserts",
      description: "Sweet recipes to end your day 🍰",
      img: "https://restaurantindia.s3.ap-south-1.amazonaws.com/s3fs-public/2025-01/360_F_176331484_nLHY9EoW0ETwPZaS9OBXPGbCJhT70GZe.jpg",
    },
    {
      category: "Snacks",
      description: "Quick and light bites 🍟",
      img: "https://t4.ftcdn.net/jpg/02/08/38/95/360_F_208389537_XYn1ukJfse2kVLxJYJpiBcjEkAHrWfBt.jpg",
    },
  ]);

  return (
    <>
      <Header />

      <section className="usercategories-section">
        <div className="usercategories-container">
          <h1 className="usercategories-title">Explore Categories</h1>
          <p className="usercategories-subtitle">
            Choose from our specially curated categories 🍴✨
          </p>

          <div className="usercategories-grid">
            {categories.map((cat, index) => (
              <div
                className="usercategory-card"
                key={index}
                style={{ backgroundImage: `url(${cat.img})` }}
              >
                <div className="overlay">
                  <h3>{cat.category}</h3>
                  <p>{cat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </>
  );
}

export default UserCategories;
