import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { FaUtensils, FaListAlt, FaUsers, FaCommentDots } from 'react-icons/fa';
import axios from 'axios';
import './AdminDashboard.css';

import RecipeManagement from './RecipeManage';
import ManageUsers from './ManageUsers.jsx';
import CommentsManagement from './ManageComments.jsx';

const SidebarLink = ({ to, icon, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={isActive ? 'active' : ''}>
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
    { fullName: 'John Doe', username: 'john_doe', email: 'john@example.com', password: 'john123', phone: '9876543210' },
    { fullName: 'Admin User', username: 'admin1', email: 'admin@example.com', password: 'adminpass', phone: '9998887777' },
    { fullName: 'Test User', username: 'test_user', email: 'test@example.com', password: 'test@123', phone: '9988776655' },
  ]);
  const [comments, setComments] = useState([]);

  const token = 'CZytLthcN4RZzT4U';

  useEffect(() => {
    axios
      .get('https://generateapi.techsnack.online/api/RecipeManagement', {
        headers: { Authorization: token },
      })
      .then((res) => setRecipes(res.data.Data || []))
      .catch((err) => console.log('GET Recipes Error:', err));
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>TasteTrove</h2>
        </div>
        <ul className="sidebar-menu">
          <li><SidebarLink to="/admin/dashboard" icon={<FaUtensils />}>Dashboard</SidebarLink></li>
          <li><SidebarLink to="/admin/recipes" icon={<FaListAlt />}>Recipes</SidebarLink></li>
          <li><SidebarLink to="/admin/users" icon={<FaUsers />}>Users</SidebarLink></li>
          <li><SidebarLink to="/admin/comments" icon={<FaCommentDots />}>Comments</SidebarLink></li>
        </ul>
      </div>

      <main className="dashboard-content">
        <Routes>
          <Route path="" element={<Navigate to="dashboard" />} /> 
          <Route path="dashboard" element={<DashboardHome recipes={recipes} users={users} comments={comments} />} />
          <Route path="recipes" element={<RecipeManagement recipes={recipes} setRecipes={setRecipes} />} />
          <Route path="users" element={<ManageUsers users={users} setUsers={setUsers} />} />
          <Route path="comments" element={<CommentsManagement comments={comments} setComments={setComments} />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
