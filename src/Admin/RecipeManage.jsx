import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Field, Form, Formik, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import './RecipeManage.css';
import { FaPlus, FaMinus, FaEdit, FaTrash } from 'react-icons/fa';

const RecipeManagement = () => {
  const [recipes, setRecipes] = useState([]);
  const [editId, setEditId] = useState(null);

  const [initialValues, setInitialValues] = useState({
    RecipeName: '',
    Image: null, 
    Ingredients: [''],
    Description: '',
    Instructions: '',
  });

  const token = 'CZytLthcN4RZzT4U';

  // Fetch all recipes
  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = () => {
    axios
      .get('https://generateapi.techsnack.online/api/RecipeManagement', {
        headers: { Authorization: token },
      })
      .then((res) => setRecipes(res.data.Data || []))
      .catch((err) => console.log('GET Error:', err));
  };

  const validationSchema = Yup.object({
    RecipeName: Yup.string().required('Enter recipe name'),
    Image: Yup.mixed().required('Please upload an image'),
    Ingredients: Yup.array().of(Yup.string().required('Required')),
    Description: Yup.string().required('Enter description'),
    Instructions: Yup.string().required('Enter instructions'),
  });

  const handleSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('RecipeName', values.RecipeName);
    formData.append('Image', values.Image);
    formData.append('Ingredients', values.Ingredients.join(','));
    formData.append('Description', values.Description);
    formData.append('Instructions', values.Instructions);

    const config = {
      headers: {
        Authorization: token,
        'Content-Type': 'multipart/form-data',
      },
    };

    if (editId) {
      axios
        .patch(
          `https://generateapi.techsnack.online/api/RecipeManagement/${editId}`,
          formData,
          config
        )
        .then(() => {
          resetForm();
          fetchRecipes();
          setEditId(null);
        })
        .catch((err) => console.log('PATCH Error:', err));
    } else {
      axios
        .post(
          'https://generateapi.techsnack.online/api/RecipeManagement',
          formData,
          config
        )
        .then(() => {
          resetForm();
          fetchRecipes();
        })
        .catch((err) => console.log('POST Error:', err));
    }
  };

  const deleteRecipe = (id) => {
    axios
      .delete(`https://generateapi.techsnack.online/api/RecipeManagement/${id}`, {
        headers: { Authorization: token },
      })
      .then(() => fetchRecipes())
      .catch((err) => console.log('DELETE Error:', err));
  };

  const editRecipe = (recipe) => {
    setInitialValues({
      RecipeName: recipe.RecipeName,
      Image: null, 
      Ingredients: recipe.Ingredients ? recipe.Ingredients.split(',') : [''],
      Description: recipe.Description,
      Instructions: recipe.Instructions,
    });
    setEditId(recipe._id || recipe.id);
  };

  return (
    <div className="recipe-management">
      <h2>Recipe Management</h2>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="recipe-form">
            <div className="form-group">
              <label>Recipe Name</label>
              <Field name="RecipeName" placeholder="Enter recipe name" />
              <ErrorMessage name="RecipeName" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Image</label>
              <input
                name="Image"
                type="file"
                onChange={(event) => {
                  setFieldValue('Image', event.currentTarget.files[0]);
                }}
              />
              <ErrorMessage name="Image" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Ingredients</label>
              <FieldArray name="Ingredients">
                {({ push, remove }) => (
                  <div>
                    {values.Ingredients.map((_, index) => (
                      <div key={index} className="ingredient-row">
                        <Field
                          name={`Ingredients.${index}`}
                          placeholder={`Ingredient ${index + 1}`}
                        />
                        {index > 0 && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="remove-btn"
                          >
                            <FaMinus />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => push('')}
                          className="add-btn"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </FieldArray>
              <ErrorMessage name="Ingredients" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Description</label>
              <Field name="Description" as="textarea" placeholder="Enter description" />
              <ErrorMessage name="Description" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Instructions</label>
              <Field name="Instructions" as="textarea" placeholder="Enter instructions" />
              <ErrorMessage name="Instructions" component="div" className="error" />
            </div>  

            <button type="submit" className="submit-btn">
              {editId ? 'Update Recipe' : 'Add Recipe'}
            </button>
          </Form>
        )}
      </Formik>

      <div className="recipe-list">
        <h3>Recipes List</h3>
        {recipes.map((recipe) => (
          <div key={recipe._id || recipe.id} className="recipe-card">
            <img
              src={
                typeof recipe.Image === 'string'
                  ? recipe.Image
                  : URL.createObjectURL(recipe.Image)
              }
              alt={recipe.RecipeName}
            />
            <div>
              <h4>{recipe.RecipeName}</h4>
              <p><strong>Description:</strong> {recipe.Description}</p>
              <p><strong>Ingredients:</strong> {recipe.Ingredients}</p>
              <p><strong>Instructions:</strong> {recipe.Instructions}</p>
            </div>
            <div className="actions">
              <button className="edit-btn" onClick={() => editRecipe(recipe)}>
                <FaEdit />
              </button>
              <button
                className="delete-btn-1"
                onClick={() => deleteRecipe(recipe._id || recipe.id)}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeManagement;
