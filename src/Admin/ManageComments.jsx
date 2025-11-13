import React, { useEffect } from "react";
import "./ManageComments.css";
import { FaTrash, FaEnvelope, FaUser } from "react-icons/fa";
import axios from "axios";

const CommentsManagement = ({ comments, setComments }) => {
  const token = "sWkH130Vmz9q0GBi";

  useEffect(() => {
    const staticComments = [
      {
        _id: "static1",
        Name: "John Doe",
        Email: "john@example.com",
        YourMessage: "Delicious and easy to make!",
      },
      {
        _id: "static2",
        Name: "Jane Smith",
        Email: "jane@example.com",
        YourMessage: "Loved the texture!",
      },
      {
        _id: "static3",
        Name: "Admin",
        Email: "admin@example.com",
        YourMessage: "Perfectly spiced.",
      },
    ];

    axios
      .get("https://generateapi.techsnack.online/api/CommentsManagement", {
        headers: { Authorization: token },
      })
      .then((res) => {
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
      .delete(
        `https://generateapi.techsnack.online/api/CommentsManagement/${id}`,
        {
          headers: { Authorization: token },
        }
      )
      .then(() => {
        setComments(comments.filter((item) => item._id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="manage-comments-container">
      <div className="header-section">
        <h1>Manage Comments</h1>
        <p className="subtitle">View and manage user messages</p>
      </div>

      <div className="summary-bar">
        <span>
          Total Comments: <strong>{comments.length}</strong>
        </span>
      </div>

      <div className="comments-cards-container">
        {comments.map((comment, idx) => (
          <div className="comment-card" key={comment._id}>
            <div className="card-top">
              <div className="commenter-info">
                <FaUser className="info-icon-1" />
                <span>{comment.Name}</span>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteComment(comment._id)}
              >
                <FaTrash />
              </button>
            </div>

            <div className="card-body">
              <div className="info-row">
                <FaEnvelope className="info-icon" />
                <span>{comment.Email}</span>
              </div>
              <div className="info-row">
                <span className="comment-message">"{comment.YourMessage}"</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentsManagement;
