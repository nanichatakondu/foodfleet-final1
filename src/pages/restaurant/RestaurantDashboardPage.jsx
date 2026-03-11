import React from "react";
import "../../styles/RestaurantDashboardPage.css";

const RestaurantDashboardPage = () => {

  const stats = [
    { title: "Total Orders", value: "128", icon: "📦" },
    { title: "Revenue Today", value: "₹12,450", icon: "💰" },
    { title: "Active Orders", value: "9", icon: "🍽" },
    { title: "Menu Items", value: "36", icon: "📋" }
  ];

  const topItems = [
    { name: "Paneer Butter Masala", orders: 52 },
    { name: "Chicken Biryani", orders: 47 },
    { name: "Veg Manchurian", orders: 39 },
    { name: "Cold Coffee", orders: 33 }
  ];

  const recentOrders = [
    { id: "#1023", customer: "Rahul", total: "₹420", status: "Preparing" },
    { id: "#1024", customer: "Anjali", total: "₹650", status: "Out for Delivery" },
    { id: "#1025", customer: "Ravi", total: "₹290", status: "Placed" },
    { id: "#1026", customer: "Sneha", total: "₹510", status: "Delivered" }
  ];

  return (

    <div className="dashboard-page">

      <div className="dashboard-header">
        <h1>🍽 Restaurant Dashboard</h1>
        <p>Monitor orders, revenue, and restaurant performance</p>
      </div>


      {/* STAT CARDS */}

      <div className="stats-grid">

        {stats.map((stat, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">{stat.icon}</div>

            <div>
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>

          </div>

        ))}

      </div>



      <div className="dashboard-main">


        {/* RECENT ORDERS */}

        <div className="dashboard-card">

          <h2>📦 Recent Orders</h2>

          <table className="orders-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentOrders.map(order => (

                <tr key={order.id}>

                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.total}</td>
                  <td>
                    <span className={`status ${order.status.toLowerCase().replace(/ /g,"-")}`}>
                      {order.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>



        {/* TOP ITEMS */}

        <div className="dashboard-card">

          <h2>🔥 Top Selling Items</h2>

          <ul className="top-items">

            {topItems.map((item,index)=>(

              <li key={index}>

                <span>{item.name}</span>

                <span className="orders-count">
                  {item.orders} orders
                </span>

              </li>

            ))}

          </ul>

        </div>

      </div>



      {/* REVENUE SECTION */}

      <div className="revenue-card">

        <h2>💰 Weekly Revenue Overview</h2>

        <div className="revenue-bars">

          <div className="bar"><span style={{height:"60%"}}></span><p>Mon</p></div>
          <div className="bar"><span style={{height:"75%"}}></span><p>Tue</p></div>
          <div className="bar"><span style={{height:"50%"}}></span><p>Wed</p></div>
          <div className="bar"><span style={{height:"90%"}}></span><p>Thu</p></div>
          <div className="bar"><span style={{height:"80%"}}></span><p>Fri</p></div>
          <div className="bar"><span style={{height:"65%"}}></span><p>Sat</p></div>
          <div className="bar"><span style={{height:"70%"}}></span><p>Sun</p></div>

        </div>

      </div>


    </div>

  );

};

export default RestaurantDashboardPage;