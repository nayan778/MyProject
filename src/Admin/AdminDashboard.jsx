import React, { useEffect, useState } from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import {
  FaUtensils,
  FaListAlt,
  FaUsers,
  FaCommentDots,
  FaBars,
} from "react-icons/fa";
import axios from "axios";
import "./AdminDashboard.css";

import RecipeManagement from "./RecipeManage";
import ManageUsers from "./ManageUsers.jsx";
import CommentsManagement from "./ManageComments.jsx";

const SidebarLink = ({ to, icon, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className={isActive ? "active" : ""} onClick={onClick}>
      {icon} {children}
    </Link>
  );
};

const DashboardHome = ({ recipes, users, comments }) => (
  <div className="dashboard-wrapper">
    <h1>Welcome to Dashboard</h1>
    <p className="subtitle">Manage recipes, users, and feedback</p>

    <div className="card-grid">
      <div className="card" tabIndex={0}>
        <h3>Total Recipes</h3>
        <p>{recipes.length}</p>
      </div>
      <div className="card" tabIndex={0}>
        <h3>Total Comments</h3>
        <p>{comments.length}</p>
      </div>
      <div className="card" tabIndex={0}>
        <h3>Total Users</h3>
        <p>{users.length}</p>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [recipes, setRecipes] = useState([]);
  const [users, setUsers] = useState([
    {
      fullName: "John Doe",
      username: "john_doe",
      email: "john@example.com",
      password: "john123",
      phone: "9876543210",
    },
    {
      fullName: "Admin User",
      username: "admin1",
      email: "admin@example.com",
      password: "adminpass",
      phone: "9998887777",
    },
    {
      fullName: "Test User",
      username: "test_user",
      email: "test@example.com",
      password: "test@123",
      phone: "9988776655",
    },
  ]);
  const [comments, setComments] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const token = "CZytLthcN4RZzT4U";

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/RecipeManagement", {
        headers: { Authorization: token },
      })
      .then((res) => setRecipes(res.data.Data || []))
      .catch((err) => console.log("GET Recipes Error:", err));
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSidebarLinkClick = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className={`admin-dashboard ${sidebarOpen ? "sidebar-open" : ""}`}>
      {isMobile && (
        <header className="admin-header">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            <FaBars />
          </button>
          <h1 className="site-title">TasteTrove</h1>
        </header>
      )}

      <nav className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>TasteTrove</h2>
        </div>
        <ul className="sidebar-menu">
          <li>
            <SidebarLink
              to="/admin/dashboard"
              icon={<FaUtensils />}
              onClick={handleSidebarLinkClick}
            >
              Dashboard
            </SidebarLink>
          </li>
          <li>
            <SidebarLink
              to="/admin/recipes"
              icon={<FaListAlt />}
              onClick={handleSidebarLinkClick}
            >
              Recipes
            </SidebarLink>
          </li>
          <li>
            <SidebarLink
              to="/admin/users"
              icon={<FaUsers />}
              onClick={handleSidebarLinkClick}
            >
              Users
            </SidebarLink>
          </li>
          <li>
            <SidebarLink
              to="/admin/comments"
              icon={<FaCommentDots />}
              onClick={handleSidebarLinkClick}
            >
              Comments
            </SidebarLink>
          </li>
        </ul>
      </nav>

      <main className="dashboard-content">
        <Routes>
          <Route path="" element={<Navigate to="dashboard" />} />
          <Route
            path="dashboard"
            element={
              <DashboardHome
                recipes={recipes}
                users={users}
                comments={comments}
              />
            }
          />
          <Route
            path="recipes"
            element={
              <RecipeManagement recipes={recipes} setRecipes={setRecipes} />
            }
          />
          <Route
            path="users"
            element={<ManageUsers users={users} setUsers={setUsers} />}
          />
          <Route
            path="comments"
            element={
              <CommentsManagement
                comments={comments}
                setComments={setComments}
              />
            }
          />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
