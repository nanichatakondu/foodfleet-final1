import React, { useState } from "react";
import { menuItems } from "../../data/sampleData";
import "../../styles/RestaurantListPage.css";

const RestaurantListPage = () => {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Veg Starters");
  const [sort, setSort] = useState("");

  let filtered = menuItems.filter(
    (item) =>
      item.category === category &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  /* SORTING */

  if (sort === "low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return (

    <div className="restaurant-page">

      {/* HERO SECTION */}

      <div className="hero">

        <img
          src="/images/hero-banner.jpg"
          alt="Food delivery"
          className="hero-image"
        />

        <div className="hero-overlay" />

        <div className="hero-content">

          <h1>Delicious Food, Delivered Fast 🚀</h1>

          <p>Order your favorite dishes</p>

          <div className="hero-search">

            <input
              type="text"
              placeholder="Search food items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button>Search</button>

          </div>

        </div>

      </div>


      {/* MENU SECTION */}

      <div className="page-container">

        <h2 className="section-title">
          FoodFleet Restaurant Menu 🍽️
        </h2>


        {/* FILTER BUTTONS */}

        <div style={{ marginBottom: "20px" }}>

          <button
            className="btn-view-menu"
            onClick={() => setCategory("Veg Starters")}
          >
            Veg Starters
          </button>

          <button
            className="btn-view-menu"
            onClick={() => setCategory("NonVeg Starters")}
          >
            Non-Veg Starters
          </button>

          <button
            className="btn-view-menu"
            onClick={() => setCategory("Drinks")}
          >
            Drinks
          </button>

          <button
            className="btn-view-menu"
            onClick={() => setCategory("Desserts")}
          >
            Desserts
          </button>


          {/* SORTING */}

          <select
            style={{ marginLeft: "15px", padding: "8px" }}
            onChange={(e) => setSort(e.target.value)}
          >

            <option value="">Sort</option>

            <option value="low">
              Price Low → High
            </option>

            <option value="high">
              Price High → Low
            </option>

          </select>

        </div>


        {/* FOOD GRID */}

        <div className="restaurant-menu-grid">

          {filtered.map((item) => (

            <div key={item.id} className="food-card">

              <img
                src={item.image}
                alt={item.name}
                className="food-card-image"
              />

              <div className="food-card-body">

                <h4>{item.name}</h4>

                <p className="price">
                  ₹{item.price}
                </p>

                <button className="btn-add-cart">
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* NO RESULTS */}

        {filtered.length === 0 && (

          <div
            style={{
              textAlign: "center",
              padding: "3rem",
              color: "#7e808c",
            }}
          >

            <p style={{ fontSize: "2rem" }}>
              🔍
            </p>

            <p>No food items found</p>

          </div>

        )}

      </div>

    </div>

  );

};

export default RestaurantListPage;