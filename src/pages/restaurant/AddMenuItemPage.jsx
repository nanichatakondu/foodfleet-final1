import React, { useState } from "react";
import { useMenu } from "../../context/MenuContext";
import "../../styles/AddMenuItemPage.css";

const AddMenuItemPage = () => {

  const { addItem } = useMenu();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
    image: ""
  });

  const [success, setSuccess] = useState(false);

  const update = (field, value) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {

    e.preventDefault();

    addItem({
      ...form,
      price: Number(form.price),
      restaurantId: "1"
    });

    setSuccess(true);

    setTimeout(() => setSuccess(false), 2000);

    setForm({
      name: "",
      description: "",
      price: "",
      category: "",
      available: true,
      image: ""
    });
  };

  return (
    <div className="add-item-page">
   

      <div className="page-header">
        <h1>➕ Add Menu Item</h1>
        <p>Add a new dish to your restaurant menu</p>
      </div>

      <div className="add-menu-form">
    

        {success && (
          <div className="success-message">
            Menu item added successfully! 🎉
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              value={form.name}
              onChange={e => update("name", e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="3"
              value={form.description}
              onChange={e => update("description", e.target.value)}
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                value={form.price}
                onChange={e => update("price", e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                value={form.category}
                onChange={e => update("category", e.target.value)}
                required
              >
                <option value="">Select category</option>
                <option value="Veg Starters">Veg Starters</option>
                <option value="NonVeg Starters">Non-Veg Starters</option>
                <option value="Drinks">Drinks</option>
                <option value="Desserts">Desserts</option>
              </select>

            </div>

          </div>

          <div className="form-group">
            <label>Image URL</label>

            <input
              type="text"
              placeholder="Paste image link"
              value={form.image}
              onChange={e => update("image", e.target.value)}
            />
          </div>

          <div className="form-group">

            <div className="toggle-switch">

              <input
                type="checkbox"
                checked={form.available}
                onChange={e => update("available", e.target.checked)}
              />

              <label>Available for ordering</label>

            </div>

          </div>

          <button type="submit" className="btn-primary">
            Add Menu Item
          </button>

        </form>

      </div>

    </div>

  );
};

export default AddMenuItemPage;