import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./RecipeDetail.css";

const RecipeDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const recipe = location.state?.recipe;

  if (!recipe) {
    return <div className="error-message">Recipe not found.</div>;
  }

  const ingredientsList = recipe.ingredients
    ? recipe.ingredients.split(",").map((i) => i.trim())
    : [];

  return (
    <div className="recipe-detail-wrapper">
      <div className="recipe-detail-card">
        <div className="left-img">
          <img src={recipe.img} alt={recipe.title} />
        </div>
        <div className="right-info">
          <h1>{recipe.title}</h1>

          {ingredientsList.length > 0 && (
            <div className="ingredients">
              <h2>Ingredients</h2>
              <ul>
                {ingredientsList.map((ing, index) => (
                  <li key={index}>{ing}</li>
                ))}
              </ul>
            </div>
          )}

          {recipe.description && (
            <div className="description">
              <h2>Description</h2>
              <p>{recipe.description}</p>
            </div>
          )}

          {recipe.instructions && (
            <div className="instructions">
              <h2>Instructions</h2>
              <p>{recipe.instructions}</p>
            </div>
          )}

          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back to Recipes
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
