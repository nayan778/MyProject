// import React from "react";
// import AdminDashboard from "./Admin/AdminDashboard";

// import "./App.css";
// // import Header from "./User/Header";
// // import Hero from "./User/Hero";
// // import Features from "./User/Features";
// // import Recipe from "./User/Recipe";
// // import Categories from "./User/Categories";
// // import FooterSec from "./User/Footer";
// // import CommentsSection from "./User/CommentsSection";
// // import RecipeSection from "./HeaderLinks/RecipeSection";
// // import Blog from "./HeaderLinks/Blog";
// // import RecipeManagement from "./Admin/RecipeManage";

// function App() {
//   return (
//     <>
//       <AdminDashboard></AdminDashboard>
//       {/* <Header></Header>
//       <Hero />
//       <Recipe></Recipe>
//       <Features></Features>
//       <Categories></Categories>
//       <CommentsSection></CommentsSection>
//       <FooterSec></FooterSec> */}

//       {/* <RecipeSection></RecipeSection>
//       <Blog></Blog> */}

//       {/* <RecipeManagement></RecipeManagement> */}
//     </>

//   );
// }

// export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Header from "./User/Header";
// import FooterSec from "./User/Footer";

// // Pages
// import RecipeSection from "./HeaderLinks/RecipeSection";
// import Blog from "./HeaderLinks/Blog";
// import UserCategories from "./HeaderLinks/UserCategories";
// import Popular from "./HeaderLinks/Popular";
// import Contact from "./HeaderLinks/Contact";
// import RecipeDetail from "./HeaderLinks/RecipeDetail";

// // Components for Home Page
// import Hero from "./User/Hero";
// import Recipe from "./User/Recipe";
// import Features from "./User/Features";
// import Categories from "./User/Categories";
// import CommentsSection from "./User/CommentsSection";

// // 🏠 Home Page
// const Home = () => (
//   <>
//     <Hero />
//     <Recipe />
//     <Features />
//     <Categories />
//     <CommentsSection />
//     <FooterSec />
//   </>
// );

// function App() {
//   return (
//     <Router>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/recipes" element={<RecipeSection />} />

//         {/* 🔹 Dynamic recipe route */}
//         <Route path="/recipe/:id" element={<RecipeDetail />} />

//         <Route path="/blog" element={<Blog />} />
//         <Route path="/categories" element={<UserCategories />} />
//         <Route path="/popular" element={<Popular />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// // App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// User pages
import Header from "./User/Header";
import FooterSec from "./User/Footer";
import Hero from "./User/Hero";
import Recipe from "./User/Recipe";
import Features from "./User/Features";
import Categories from "./User/Categories";
import CommentsSection from "./User/CommentsSection";
import RecipeSection from "./HeaderLinks/RecipeSection";
import RecipeDetail from "./HeaderLinks/RecipeDetail";
import Blog from "./HeaderLinks/Blog";
import UserCategories from "./HeaderLinks/UserCategories";
import Popular from "./HeaderLinks/Popular";
import Contact from "./HeaderLinks/Contact";

import AdminDashboard from "./Admin/AdminDashboard";

import Login from "./Login";

const UserLayout = ({ children }) => (
  <>
    <Header />
    {children}
    <FooterSec />
  </>
);

const Home = () => (
  <UserLayout>
    <Hero />
    <Recipe />
    <Features />
    <Categories />
    <CommentsSection />
  </UserLayout>
);

function App() {
  const [userType, setUserType] = useState(localStorage.getItem("userType") || null);
  const [allRecipes, setAllRecipes] = useState([]);

  useEffect(() => {
    if (userType) localStorage.setItem("userType", userType);
    else localStorage.removeItem("userType");
  }, [userType]);

  const ProtectedRoute = ({ children }) => {
    if (userType !== "admin") return <Navigate to="/login" replace />;
    return children;
  };

  return (
    <Router>
      <Routes>
        {/* Login page */}
        <Route path="/login" element={<Login setUserType={setUserType} />} />

        <Route path="/" element={<Home />} />
        <Route
          path="/recipes"
          element={
            <UserLayout>
              <RecipeSection setAllRecipesGlobal={setAllRecipes} />
            </UserLayout>
          }
        />
        <Route
          path="/recipe/:id"
          element={
            <UserLayout>
              <RecipeDetail allRecipes={allRecipes} />
            </UserLayout>
          }
        />
        <Route
          path="/categories"
          element={
            <UserLayout>
              <UserCategories />
            </UserLayout>
          }
        />
        <Route
          path="/popular"
          element={
            <UserLayout>
              <Popular />
            </UserLayout>
          }
        />
        <Route
          path="/blog"
          element={
            <UserLayout>
              <Blog />
            </UserLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <UserLayout>
              <Contact />
            </UserLayout>
          }
        />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
