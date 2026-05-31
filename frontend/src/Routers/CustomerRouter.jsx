import { Routes, Route, useLocation } from "react-router-dom";

import Home from "../component/Home/Home";
import RestaurantDetails from "../component/Restaurant/RestaurantDetails";
import Cart from "../component/Cart/Cart";

import Profile from "../component/Profile/Profile";
import UserProfile from "../component/Profile/UserProfile";
import Address from "../component/Profile/Address";
import Favorites from "../component/Profile/Favorites";
import Events from "../component/Profile/Events";
import Orders from "../component/Profile/Orders";

import Navbar from "../component/Navbar/Navbar";
import Auth from "../component/Auth/Auth";
import Footer from "../component/Footer/Footer";
import PaymentSuccess from "../component/PaymentSuccess/PaymentSuccess";

const CustomerRouter = () => {
  const location = useLocation();
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="payment/success/:id" element={<PaymentSuccess />} />

        <Route path="/account/:register" element={<Home />} />

        <Route
          path="/restaurant/:city/:title/:id"
          element={<RestaurantDetails />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route path="/admin/restaurant" element={<Home />} />

        <Route path="/my-profile/*" element={<Profile />}>
          <Route index element={<UserProfile />} />
          <Route path="orders" element={<Orders />} />
          <Route path="address" element={<Address />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="events" element={<Events />} />
        </Route>
      </Routes>

      <Auth />
      {location.pathname === "/" && <Footer />}
    </div>
  );
};

export default CustomerRouter;
