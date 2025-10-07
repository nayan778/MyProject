import React, { useState } from "react";
import "./CommentsSection.css";

const CommentsSection = () => {
  const [commentText, setCommentText] = useState("");
  const [commentName, setCommentName] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !commentName.trim()) return;

    console.log("Comment submitted:", { name: commentName, text: commentText });

    setSuccessMessage("✅ Your comment has been submitted for review.");
    setCommentText("");
    setCommentName("");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="comments-box-wrapper">
      <div className="comments-box-card">
        <h2 className="comments-box-title">Share Your Thoughts</h2>

         <form className="comments-box-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={commentName}
            onChange={(e) => setCommentName(e.target.value)}
            className="comments-box-input"
            required
          />
          <textarea
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="comments-box-textarea"
            required
          />
          <button type="submit" className="comments-box-button">
            Post Comment
          </button>
        </form>

        {successMessage && <p className="comments-box-success">{successMessage}</p>}

        <p className="comments-box-note">
          💡 Your comment will be submitted for review and will appear once approved by the admin.
        </p>
      </div>
    </div>
  );
};

export default CommentsSection;
