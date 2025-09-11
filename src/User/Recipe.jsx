import React from "react";
import "./Recipe.css";

const recipes = [
    {
        title: "Spinach and Cheese Pasta",
        category: "Super Delicious",
        img: "https://www.allrecipes.com/thmb/9GSB-LA0bSBAytBO17GXIk2NGbc=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/263551creamy-gorgonzola-spinach-pastafabeveryday4x3-a129ddafcaac485eae824192a861ead7.jpg",
        rating: 5,
    },
    {
        title: "Fancy Glazed Donuts",
        category: "Super Delicious",
        img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu3.jpg",
        rating: 5,
    },
    {
        title: "Mighty Cheesy Breakfast Burger",
        category: "Super Delicious",
        img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu4.jpg",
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
    const categories = [...new Set(recipes.map(r => r.category))];

    return (
        <section className="updated-recipe-section">
            <div className="recipe-container">
                {categories.map((cat, idx) => (
                    <div key={idx} className="updated-category-block">
                        <h2 className="updated-category-title">{cat}</h2>
                        <div className="updated-recipe-grid">
                            {recipes
                                .filter(r => r.category === cat)
                                .map((recipe, i) => (
                                    <div className="updated-recipe-card" key={i}>
                                        <img src={recipe.img} alt={recipe.title} />
                                        <div className="updated-recipe-info">
                                            <div className="updated-stars">{"★".repeat(recipe.rating)}</div>
                                            <h3 className="updated-recipe-title">{recipe.title}</h3>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Recipe;
