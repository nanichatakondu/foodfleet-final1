import React from "react";
import { useMenu } from "../../context/MenuContext";
import "../../styles/MenuManagementPage.css";

const MenuManagementPage = () => {

  const { items, deleteItem, toggleAvailability } = useMenu();

  return (
    <div className="mm-page">

      <div className="mm-container">

        <div className="mm-header">
          <h1>📋 Menu Management</h1>
          <p>Manage your restaurant's menu items</p>
        </div>

        <div className="mm-grid">

          {items.map(item => (

            <div key={item.id} className="mm-card">

              <img
                src={item.image}
                alt={item.name}
                className="mm-img"
              />

              <div className="mm-info">

                <h4>{item.name}</h4>

                <p className="mm-price">₹{item.price}</p>

                <div className="mm-tags">

                  <span className="mm-category">
                    {item.category}
                  </span>

                  <span
                    className={`mm-status ${
                      item.available ? "mm-available" : "mm-unavailable"
                    }`}
                  >
                    {item.available ? "Available" : "Unavailable"}
                  </span>

                </div>

                <div className="mm-actions">

                  <button
                    className="mm-btn mm-enable"
                    onClick={() => toggleAvailability(item.id)}
                  >
                    {item.available ? "🚫 Disable" : "✅ Enable"}
                  </button>

                  <button
                    className="mm-btn mm-delete"
                    onClick={() => deleteItem(item.id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default MenuManagementPage;