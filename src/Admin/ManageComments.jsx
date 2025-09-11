import React, { useEffect } from "react";
import "./ManageComments.css";
import { FaTrash } from "react-icons/fa";
import axios from "axios";

const CommentsManagement = ({ comments, setComments }) => {
  const token = "sWkH130Vmz9q0GBi";

  // Static placeholder comments
  const staticComments = [
    { _id: "static1", Name: "John Doe", Email: "john@example.com", YourMessage: "Delicious and easy to make!" },
    { _id: "static2", Name: "Jane Smith", Email: "jane@example.com", YourMessage: "Loved the texture!" },
    { _id: "static3", Name: "Admin", Email: "admin@example.com", YourMessage: "Perfectly spiced." },
  ];

  useEffect(() => {
    // Fetch API comments once
    axios
      .get("https://generateapi.techsnack.online/api/CommentsManagement", { headers: { Authorization: token } })
      .then((res) => {
        // Merge static + API comments
        setComments([...staticComments, ...res.data.Data]);
      })
      .catch((err) => console.log(err));
  }, [setComments]);

  const deleteComment = (id) => {
    if (id.startsWith("static")) {
      setComments(comments.filter((item) => item._id !== id));
      return;
    }
    axios
      .delete(`https://generateapi.techsnack.online/api/CommentsManagement/${id}`, { headers: { Authorization: token } })
      .then(() => {
        // Remove deleted comment from state
        setComments(comments.filter((item) => item._id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="comments-container">
      <div className="comments-header">
        <h1>Manage Comments</h1>
        <p className="subtitle">View and delete user messages</p>
      </div>

      <div className="comments-summary">
        <strong>Total Messages:</strong> {comments.length}
      </div>

      <div className="comments-table-wrapper">
        <table className="comments-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Your Message</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.Name}</td>
                <td>{item.Email}</td>
                <td>{item.YourMessage}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteComment(item._id)}>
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

export default CommentsManagement;
