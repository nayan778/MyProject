import React, { useEffect, useState } from "react";
import "./Recipe.css";

const recipes = [
  {
    title: "Spinach and Cheese Pasta",
    category: "Super Delicious",
    img: "https://lemoninginger.com/wp-content/uploads/2015/01/IMG_4727.jpg",
    rating: 5,
  },
  {
    title: "Fancy Glazed Donuts",
    category: "Super Delicious",
    img: "https://thecozyapron.com/wp-content/uploads/2019/10/maple-donuts_thecozyapron_1.jpg",
    rating: 5,
  },
  {
    title: "Mighty Cheesy Breakfast Burger",
    category: "Super Delicious",
    img: "https://media.istockphoto.com/id/534159727/photo/hearty-breakfast-sandwich-on-a-bagel.jpg?s=612x612&w=0&k=20&c=tUIgL9GFlT5wx9p9GVaSM85O03CERb9L3oE_xxaKJ5g=",
    rating: 5,
  },
  {
    title: "Caramel Strawberry Milkshake",
    category: "Sweet Tooth",
    img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu5.jpg",
    rating: 5,
  },
  {
    title: "Chocolate and Banana Jar Cake",
    category: "Sweet Tooth",
    img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu6.jpg",
    rating: 5,
  },
  {
    title: "Berry Maddness Biscuits",
    category: "Sweet Tooth",
    img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu7.jpg",
    rating: 5,
  },
];

function Recipe() {
  const categories = [...new Set(recipes.map((r) => r.category))];
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const cards = document.querySelectorAll(".updated-recipe-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => [...prev, entry.target.dataset.id]);
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="updated-recipe-section">
      <div className="recipe-container">
        {categories.map((cat, idx) => (
          <div key={idx} className="updated-category-block">
            <h2 className="updated-category-title">{cat}</h2>
            <div className="updated-recipe-grid">
              {recipes
                .filter((r) => r.category === cat)
                .map((recipe, i) => {
                  const id = `${cat}-${i}`;
                  return (
                    <div
                      className={`updated-recipe-card ${
                        visibleCards.includes(id) ? "fade-in-up" : "hidden"
                      }`}
                      key={i}
                      data-id={id}
                    >
                      <img src={recipe.img} alt={recipe.title} />
                      <div className="updated-recipe-info">
                        <div className="updated-stars">
                          {"★".repeat(recipe.rating)}
                        </div>
                        <h3 className="updated-recipe-title">{recipe.title}</h3>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Recipe;
