import React from "react";
import "./Popular.css";
import Header from "../User/Header";
// import Footer from "../User/Footer";

const popularRecipes = [
  { title: "Loaded Veggie Pizza", category: "All-Time Favorites", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGsO8_BXeu1PTx2mLrb7OPazuxz4hJp273FQ&s", rating: 5 },
  { title: "Classic Cheeseburger", category: "All-Time Favorites", img: "https://iambaker.net/wp-content/uploads/2019/05/cheeseburger-1.jpg", rating: 5 },
  { title: "Fancy Glazed Donuts", category: "Sweet Tooth", img: "https://thefancypantskitchen.com/wp-content/uploads/2020/02/IMG_7661-2.jpg", rating: 4 },
  { title: "Mighty Cheesy Pasta", category: "Super Delicious", img: "https://www.allrecipes.com/thmb/9GSB-LA0bSBAytBO17GXIk2NGbc=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/263551creamy-gorgonzola-spinach-pastafabeveryday4x3-a129ddafcaac485eae824192a861ead7.jpg", rating: 5 },
  { title: "Strawberry Milkshake", category: "Sweet Tooth", img: "https://www.southernliving.com/thmb/Pjen-ZbICS3PZQahGKH1EfE81sE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Boursin-Pasta-Sauce_-2x3-112-fa530d8f282843b482a591330003f542.jpg", rating: 4 },
  { title: "Chocolate Jar Cake", category: "Sweet Tooth", img: "https://gurgaonbakers.com/wp-content/uploads/2021/01/chocolate-truffle-jar-cake.jpg", rating: 5 },
  { title: "Berry Madness Biscuits", category: "Sweet Tooth", img: "https://fabrx.co/preview/tastebite/assets/images/menus/menu7.jpg", rating: 4 },
  { title: "South Indian Masala Dosa", category: "Desi Specials", img: "https://delishglobe.com/wp-content/uploads/2024/09/Masala-dosa-1.png", rating: 5 },
  { title: "Paneer Butter Masala", category: "Desi Specials", img: "https://www.ruchiskitchen.com/wp-content/uploads/2020/12/Paneer-butter-masala-recipe-3-500x500.jpg", rating: 5 },
  { title: "Blueberry Muffins", category: "Bakery Treats", img: "https://www.rainbownourishments.com/wp-content/uploads/2022/03/vegan-blueberry-muffins-1-1.jpg", rating: 5 },
  { title: "Classic Chocolate Cake", category: "Bakery Treats", img: "https://www.foodandwine.com/thmb/JB9N0qA141JpFZVJ-EBxCQ9kJx8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/moms-chocolate-cake-XL-RECIPE0918-10dde1dcd79b47b9876cda8812f11ad6.jpg", rating: 5 },
  { title: "Cranberry Ice Cream Cake", category: "Desserts", img: "https://www.keep-calm-and-eat-ice-cream.com/wp-content/uploads/2024/07/Cranberry-cheesecake-hero-04.jpg", rating: 4 },
  { title: "No Bake Cheesecake", category: "Desserts", img: "https://www.budgetbytes.com/wp-content/uploads/2023/09/No-Bake-Cheesecake-Slice2.jpg", rating: 5 },
  { title: "Veggie Loaded Sandwich", category: "All-Time Favorites", img: "https://www.darngoodveggies.com/wp-content/uploads/2018/12/IMG_8502.jpg", rating: 4 },
  { title: "Crispy French Fries", category: "Snacks", img: "https://d3awvtnmmsvyot.cloudfront.net/api/file/4nUe6FuzSEST9rU44Ilr/convert?fit=max&w=1450&quality=60&cache=true&rotate=exif&compress=true", rating: 5 },
  { title: "Refreshing Lemonade", category: "Drinks", img: "https://www.allrecipes.com/thmb/vUpsMhQ_EA5qXy6AmXAgDyI4PMU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/197751_RefreshingCucumberLemonade_ddmfs_3x4_3673-cf60e5dcd1db4d149ec5e0c34569f690.jpg", rating: 4 },
];

function Popular() {
  return (
    <>
      <Header />

      <section className="popular-section">
        <div className="popular-container">
          <h1 className="popular-title">Popular Recipes</h1>
          <p className="popular-subtitle">
            Handpicked recipes loved by our community 🍴✨
          </p>

          <div className="popular-grid">
            {popularRecipes.map((recipe, i) => (
              <div className="popular-card" key={i}>
                <div className="image-wrapper">
                  <img src={recipe.img} alt={recipe.title} />
                  <span className="category-tag">{recipe.category}</span>
                </div>
                <div className="recipe-info">
                  <div className="stars">{"★".repeat(recipe.rating)}</div>
                  <h3>{recipe.title}</h3>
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

export default Popular;
