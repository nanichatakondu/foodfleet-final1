import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

/* CUSTOMER */
import RestaurantListPage from "./pages/customer/RestaurantListPage";
import PlaceOrderPage from "./pages/customer/PlaceOrderPage";
import TrackOrderPage from "./pages/customer/TrackOrderPage";
import RateOrderPage from "./pages/customer/RateOrderPage";
import OffersPage from "./pages/customer/OffersPage";
import SupportPage from "./pages/customer/SupportPage";
import ProfilePage from "./pages/customer/ProfilePage";

/* RESTAURANT */
import AddMenuItemPage from "./pages/restaurant/AddMenuItemPage";
import MenuManagementPage from "./pages/restaurant/MenuManagementPage";
import RestaurantOrdersPage from "./pages/restaurant/RestaurantOrdersPage";
import RestaurantDashboardPage from "./pages/restaurant/RestaurantDashboardPage";
import RestaurantRatingsPage from "./pages/restaurant/RestaurantRatingsPage";
import RestaurantProfilePage from "./pages/restaurant/RestaurantProfilePage";
import RestaurantReportsPage from "./pages/restaurant/RestaurantReportsPage";

/* DRIVER */
import DriverDeliveriesPage from "./pages/driver/DriverDeliveriesPage";
import Pickup from "./pages/driver/Pickup";
import Update from "./pages/driver/Update";
import DriverHistoryPage from "./pages/driver/DriverHistoryPage";
import DriverEarningsPage from "./pages/driver/DriverEarningsPage";
import DriverMapPage from "./pages/driver/DriverMapPage";
import DriverProfilePage from "./pages/driver/DriverProfilePage";

import "./styles/app.css";


/* ==============================
PROTECTED ROUTE
============================== */

const ProtectedRoute = ({ children, allowedRoles }) => {

const { user, isLoggedIn } = useAuth();

if (!isLoggedIn) return <Navigate to="/login" />;

if (allowedRoles && user && !allowedRoles.includes(user.role)) {
return <Navigate to="/login" />;
}

return children;

};


/* ==============================
APP ROUTES
============================== */

const AppRoutes = () => {

const { isLoggedIn, user } = useAuth();

const getHomeRedirect = () => {

if (!isLoggedIn) return "/login";

if (user?.role === "customer") return "/restaurants";

if (user?.role === "restaurant") return "/restaurant-orders";

return "/deliveries";

};

return (

<Routes>

{/* AUTH */}

<Route
path="/login"
element={
isLoggedIn ? <Navigate to={getHomeRedirect()} /> : <LoginPage />
}
/>

<Route
path="/register"
element={
isLoggedIn ? <Navigate to={getHomeRedirect()} /> : <RegisterPage />
}
/>


{/* CUSTOMER */}

<Route
path="/restaurants"
element={
<ProtectedRoute allowedRoles={["customer"]}>
<RestaurantListPage />
</ProtectedRoute>
}
/>

<Route
path="/restaurant/:id/menu"
element={
<ProtectedRoute allowedRoles={["customer"]}>
<PlaceOrderPage />
</ProtectedRoute>
}
/>

<Route
path="/track-orders"
element={
<ProtectedRoute allowedRoles={["customer"]}>
<TrackOrderPage />
</ProtectedRoute>
}
/>

<Route
path="/rate-order"
element={
<ProtectedRoute allowedRoles={["customer"]}>
<RateOrderPage />
</ProtectedRoute>
}
/>

<Route path="/offers" element={<OffersPage />} />
<Route path="/support" element={<SupportPage />} />
<Route path="/profile" element={<ProfilePage />} />


{/* RESTAURANT */}

<Route
path="/restaurant-dashboard"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<RestaurantDashboardPage />
</ProtectedRoute>
}
/>

<Route
path="/restaurant-orders"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<RestaurantOrdersPage />
</ProtectedRoute>
}
/>

<Route
path="/menu-management"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<MenuManagementPage />
</ProtectedRoute>
}
/>

<Route
path="/add-menu-item"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<AddMenuItemPage />
</ProtectedRoute>
}
/>

<Route
path="/restaurant-ratings"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<RestaurantRatingsPage />
</ProtectedRoute>
}
/>

<Route
path="/restaurant-profile"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<RestaurantProfilePage />
</ProtectedRoute>
}
/>

<Route
path="/restaurant-reports"
element={
<ProtectedRoute allowedRoles={["restaurant"]}>
<RestaurantReportsPage />
</ProtectedRoute>
}
/>


{/* DRIVER */}

<Route
path="/deliveries"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<DriverDeliveriesPage />
</ProtectedRoute>
}
/>

<Route
path="/pickup"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<Pickup />
</ProtectedRoute>
}
/>

<Route
path="/update"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<Update />
</ProtectedRoute>
}
/>

<Route
path="/history"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<DriverHistoryPage />
</ProtectedRoute>
}
/>

<Route
path="/earnings"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<DriverEarningsPage />
</ProtectedRoute>
}
/>

<Route
path="/driver-map"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<DriverMapPage />
</ProtectedRoute>
}
/>

<Route
path="/driver-profile"
element={
<ProtectedRoute allowedRoles={["driver"]}>
<DriverProfilePage />
</ProtectedRoute>
}
/>


{/* DEFAULT */}

<Route path="/" element={<Navigate to={getHomeRedirect()} />} />
<Route path="*" element={<Navigate to={getHomeRedirect()} />} />

</Routes>

);

};


/* ==============================
APP LAYOUT
============================== */

const AppLayout = () => {

const { isLoggedIn } = useAuth();

return (

<>

{/* SHOW NAVBAR ONLY AFTER LOGIN */}

{isLoggedIn && <Navbar />}

<AppRoutes />

{/* SHOW FOOTER ONLY AFTER LOGIN */}

{isLoggedIn && <Footer />}

</>

);

};


/* ==============================
MAIN APP
============================== */

const App = () => (

<BrowserRouter>

<AuthProvider>

<CartProvider>

<AppLayout />

</CartProvider>

</AuthProvider>

</BrowserRouter>

);

export default App;