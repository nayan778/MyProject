import React, { useState } from "react";
import "./Categories.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const CategoriesManagement = ({ categories, setCategories }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [initialValues, setInitialValues] = useState({
    category: "",
    description: "",
  });

  const validationSchema = Yup.object({
    category: Yup.string().required("Enter category name"),
    description: Yup.string().required("Enter description"),
  });

  const handleSubmit = (values, { resetForm }) => {
    if (editIndex !== null) {
      const updated = [...categories];
      updated[editIndex] = values;
      setCategories(updated);
      setEditIndex(null);
    } else {
      setCategories([...categories, values]);
    }
    resetForm();
    setInitialValues({ category: "", description: "" });
  };

  const handleEdit = (item, index) => {
    setInitialValues(item);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = [...categories];
    updated.splice(index, 1);
    setCategories(updated);
  };

  return (
    <div className="category-p">
      {/* Header */}
      <div className="header-bar">
        <h1>Manage Categories</h1>
      </div>
      <p className="subtitle">Add, edit, or remove recipe categories</p>

      {/* Form */}
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form className="category-form">
            {/* Category Name */}
            <div className="form-field full">
              <label>Category Name</label>
              <Field name="category" placeholder="e.g. Breakfast" />
              <ErrorMessage
                name="category"
                component="div"
                className="error"
              />
            </div>

            {/* Description */}
            <div className="form-field full">
              <label>Description</label>
              <Field name="description" placeholder="Short description" />
              <ErrorMessage
                name="description"
                component="div"
                className="error"
              />
            </div>

            <button type="submit">
              {editIndex !== null ? "Update" : "Add"} Category
            </button>
          </Form>
        )}
      </Formik>

      {/* Table */}
      <div className="table-wrapper">
        <table className="category-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item, index)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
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

export default CategoriesManagement;
