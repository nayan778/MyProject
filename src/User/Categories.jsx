// Categories.jsx
import React from "react";
import "./Categories.css";

const categories = [
    {
        name: "Pasta",
        img: "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?cs=srgb&dl=pexels-enginakyurt-1438672.jpg&fm=jpg",
    },
    {
        name: "Pizza",
        img: "https://t3.ftcdn.net/jpg/00/27/57/96/360_F_27579652_tM7V4fZBBw8RLmZo0Bi8WhtO2EosTRFD.jpg",
    },
    {
        name: "Vegan",
        img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu10.png",
    },
    {
        name: "Desserts",
        img: "https://t3.ftcdn.net/jpg/01/10/04/56/360_F_110045647_G2dIiAPxt8G7onNhaxF5nDCaL0HTxKs4.jpg",
    },
    {
        name: "Smoothies",
        img: "https://www.tasteofhome.com/wp-content/uploads/2017/09/Fruity-Red-Smoothies_exps15737_RDS2677379B02_15_4bC_RMS.jpg",
    },
    {
        name: "Breakfast",
        img: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=500",
    },
];

function Categories() {
    return (
        <section className="categories-section">
            <div className="container">
                <h2 className="categories-title">Popular Categories</h2>
                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <div className="category-card" key={index}>
                            <div className="category-img">
                                <img src={cat.img} alt={cat.name} />
                            </div>
                            <p>{cat.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Categories;
