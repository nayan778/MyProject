import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./RecipeSection.css";

const staticRecipes = [
  {
    id: "s1",
    title: "Caramel Strawberry Milkshake",
    img: "https://monin.in/cdn/shop/files/strawberrycaremelmillkshake_57960525-7a98-4d6e-b4a4-02fb26bb3f63.png?v=1686142214",
    ingredients: "Milk, Strawberries, Caramel Syrup",
    description: "A sweet and refreshing milkshake, perfect for summer.",
    instructions:
      "Blend milk, strawberries, and caramel until smooth. Serve chilled.",
  },
  {
    id: "s2",
    title: "Cashew Vegan Rice",
    img: "https://thehealthyfoodie.com/wp-content/uploads/2019/10/Tofu-Cashew-Fried-Rice-11.jpg",
    ingredients: "Rice, Cashew, Tofu, Mixed Veggies",
    description: "A healthy and protein-packed vegan fried rice.",
    instructions: "Cook rice, stir fry veggies and tofu, add cashews, and mix.",
  },
  {
    id: "s3",
    title: "Smoked Salmon Salad Sandwich",
    img: "https://thecozyapron.com/wp-content/uploads/2024/05/smoked-salmon-sandwich_thecozyapron_1.jpg",
    ingredients: "Smoked Salmon, Bread, Lettuce, Cream Cheese",
    description: "A fresh and savory smoked salmon sandwich.",
    instructions:
      "Spread cream cheese on bread, add salmon and lettuce, serve fresh.",
  },
  {
    id: "s4",
    title: "Salmon in Creamy Sun Dried Tomato Sauce",
    img: "https://bellasunluci.com/public/uploads/recipes/_featured/Cumin-Crusted-Salmon-with-Sun-Dried-Tomato-Chutney-and-Yogurt-Cream-RECIPE-SECTION.jpg",
    ingredients: "Salmon, Sun Dried Tomatoes, Cream Sauce",
    description: "Rich salmon cooked in a creamy sun dried tomato sauce.",
    instructions:
      "Cook salmon fillet, prepare creamy tomato sauce, mix and serve.",
  },
  {
    id: "s5",
    title: "Healthy Jam Waffle Breakfast",
    img: "https://i0.wp.com/vegehomecooking.com/wp-content/uploads/2024/04/AlmondButterandJamWaffles8.jpg?resize=700%2C527&ssl=1",
    ingredients: "Waffles, Fruit Jam, Berries",
    description: "A delicious and energetic breakfast waffle with jam.",
    instructions: "Toast waffle, spread jam, top with berries and serve.",
  },
  {
    id: "s6",
    title: "Chocolate and Banana Jar Cake",
    img: "https://masonjarrecipe.com/wp-content/uploads/2023/01/Champagne-cake-jars-bite-shot.jpg.webp",
    ingredients: "Banana, Cocoa, Flour, Sugar",
    description: "A soft and sweet banana-chocolate jar cake.",
    instructions:
      "Mix banana and cocoa into batter, bake in jars, serve chilled.",
  },
  {
    id: "s7",
    title: "Caramel Blueberry Scones",
    img: "https://sallysbakingaddiction.com/wp-content/uploads/2019/04/scone-varieties.jpg",
    ingredients: "Flour, Blueberries, Caramel Sauce",
    description: "Soft scones with blueberry and caramel drizzle.",
    instructions:
      "Mix dough with blueberries, bake, drizzle caramel before serving.",
  },
  {
    id: "s8",
    title: "Blueberry Carrot Cake",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR73lUSt8P8VaChB8Mzb8RrLD2Lqy8UvsQN6g&s",
    ingredients: "Carrots, Blueberries, Flour, Sugar",
    description: "Moist carrot cake with a fruity blueberry twist.",
    instructions: "Bake grated carrot cake, add blueberries, frost if desired.",
  },
  {
    id: "s9",
    title: "Spicy Chickpea Salad",
    img: "https://i.ytimg.com/vi/EtpwOvjCNEI/hq720.jpg",
    ingredients: "Chickpeas, Spices, Onion, Tomato",
    description: "A healthy, tangy, and spicy chickpea salad.",
    instructions: "Mix boiled chickpeas with veggies and spices, serve cold.",
  },
  {
    id: "s10",
    title: "Tomato Basil Soup",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpthLQ-xEHIHfmQjWZtRMwbeDIEw3j9cherQ&s",
    ingredients: "Tomatoes, Basil, Cream",
    description: "Classic Italian-style tomato basil soup.",
    instructions: "Simmer tomatoes and basil, blend smooth, serve with cream.",
  },
  {
    id: "s11",
    title: "Egg on Toast",
    img: "https://www.dontgobaconmyheart.co.uk/wp-content/uploads/2022/04/egg-and-bacon-on-toast.jpg",
    ingredients: "Bread, Egg, Butter",
    description: "Simple yet filling egg on toast.",
    instructions: "Toast bread, fry egg sunny side up, serve together.",
  },
  {
    id: "s12",
    title: "Noodle Bowl",
    img: "https://i2.wp.com/lifemadesimplebakes.com/wp-content/uploads/2015/03/Spicy-Thai-Noodle-Bowls-square-1200.jpg",
    ingredients: "Noodles, Veggies, Soy Sauce, Spices",
    description: "A hot and spicy noodle bowl.",
    instructions: "Boil noodles, stir fry with veggies and spices, serve hot.",
  },
];

const RecipeSection = () => {
  const [allRecipes, setAllRecipes] = useState([]);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await axios.get(
        "https://generateapi.techsnack.online/api/RecipeManagement",
        { headers: { Authorization: "CZytLthcN4RZzT4U" } }
      );

      const apiRecipes =
        res.data.Data?.map((recipe) => ({
          id: recipe._id,
          title: recipe.RecipeName,
          img: recipe.Image,
          ingredients: recipe.Ingredients,
          description: recipe.Description,
          instructions: recipe.Instructions,
        })) || [];

      setAllRecipes([...staticRecipes, ...apiRecipes]);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setAllRecipes(staticRecipes); // fallback
    }
  };

  return (
    <div className="recipe-section-wrapper">
      <div className="recipe-hero-wrapper">
        <img
          src="https://img.freepik.com/free-photo/top-view-food-frame-with-copy-space_23-2148723442.jpg"
          alt="Delicious food"
          className="recipe-hero-img"
        />
        <div className="recipe-hero-overlay">
          <h1 className="recipe-hero-title">Delicious Recipes For You</h1>
          <p className="recipe-hero-subtitle">
            Discover new tastes and flavors every day
          </p>
        </div>
      </div>

      <section className="recipe-list-section">
        <h2 className="recipe-section-title">Our Delicious Picks</h2>
        <div className="recipe-section-underline"></div>

        <div className="recipe-cards-grid">
          {allRecipes.map((recipe) => (
            <Link
              key={recipe.id}
              to={`/recipe/${recipe.id}`}
              state={{ recipe }}
              className="recipe-card-link"
            >
              <img
                src={recipe.img}
                alt={recipe.title}
                className="recipe-card-img"
              />
              <h3 className="recipe-card-title">{recipe.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default RecipeSection;
