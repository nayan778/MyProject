import React, { useState } from "react";
import "./ManageUsers.css";
import {
  FaTrash,
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhoneAlt,
} from "react-icons/fa";
import { RiUserFill } from "react-icons/ri";



const ManageUsers = () => {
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
    {
      fullName: "Test User",
      username: "test_user",
      email: "test@example.com",
      password: "test@123",
      phone: "9988776655",
    },
    {
      fullName: "Test User",
      username: "test_user",
      email: "test@example.com",
      password: "test@123",
      phone: "9988776655",
    },
    
  ]);

  const handleDelete = (index) => {
    const list = [...users];
    list.splice(index, 1);
    setUsers(list);
  };

  return (
    <div className="manage-users-container">
      <div className="header-section">
        <h1>Manage Users</h1>
        <p className="subtitle">View and manage registered users</p>
      </div>

      <div className="summary-bar">
        <span>
          Total Users: <strong>{users.length}</strong>
        </span>
      </div>

      <div className="cards-container">
        {users.map((user, idx) => (
          <div className="user-card" key={idx}>
            <div className="card-top">
              <div className="avatar-icon">
                <RiUserFill size={28} />
              </div>
              <button className="delete-btn" onClick={() => handleDelete(idx)}>
                <FaTrash />
              </button>
            </div>
            <div className="card-body">
              <div className="info-row">
                <FaUser className="info-icon" />
                <div className="info-text">
                  <span className="label">Full Name</span>
                  <span className="value">{user.fullName}</span>
                </div>
              </div>
              <div className="info-row">
                <FaUser className="info-icon" />
                <div className="info-text">
                  <span className="label">Username</span>
                  <span className="value">{user.username}</span>
                </div>
              </div>
              <div className="info-row">
                <FaEnvelope className="info-icon" />
                <div className="info-text">
                  <span className="label">Email</span>
                  <span className="value">{user.email}</span>
                </div>
              </div>
              <div className="info-row">
                <FaLock className="info-icon" />
                <div className="info-text">
                  <span className="label">Password</span>
                  <span className="value">{user.password}</span>
                </div>
              </div>
              <div className="info-row">
                <FaPhoneAlt className="info-icon" />
                <div className="info-text">
                  <span className="label">Phone</span>
                  <span className="value">{user.phone}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageUsers;
