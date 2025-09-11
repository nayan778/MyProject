// import React, { useState } from 'react';
import './ManageComments.css';
import { FaTrash } from 'react-icons/fa';

const CommentsManagement = ({comments, setComments}) => {
  // const [comments, setComments] = useState([
  //   { user: 'John Doe', recipe: 'Pasta', comment: 'Delicious and easy to make!' },
  //   { user: 'Jane Smith', recipe: 'Chocolate Cake', comment: 'Loved the texture!' },
  //   { user: 'Admin', recipe: 'Biryani', comment: 'Perfectly spiced.' },
  // ]);

  const handleDelete = (index) => {
    const updated = [...comments];
    updated.splice(index, 1);
    setComments(updated);
  };

  return (
    <div className="comments-page">
      <h1>Manage Comments</h1>
      <p className="subtitle">View and delete recipe comments</p>

      <div className="comments-summary">
        <strong>Total Comments:</strong> {comments.length}
      </div>

      <table className="comments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>User</th>
            <th>Recipe</th>
            <th>Comment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            comments.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.user}</td>
                <td>{item.recipe}</td>
                <td>{item.comment}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(index)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}
export default CommentsManagement;
