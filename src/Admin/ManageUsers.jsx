import React, { useState } from "react";
import "./ManageUsers.css";
import { FaTrash } from "react-icons/fa";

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
    
  ]);

  const handleDelete = (index) => {
    const list = [...users];
    list.splice(index, 1);
    setUsers(list);
  };

  return (
    <div className="manage-users-container">
      {/* Header */}
      <div className="manage-users-header">
        <h1>Manage Users</h1>
        <p className="subtitle">View all registered users</p>
      </div>

      {/* Summary */}
      <div className="manage-users-summary">
        <p>
          <strong>Total Users:</strong> {users.length}
        </p>
      </div>

      {/* Users Table */}
      <div className="manage-users-table-wrapper">
        <table className="manage-users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Password</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.fullName}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.phone}</td>
                <td>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(index)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
