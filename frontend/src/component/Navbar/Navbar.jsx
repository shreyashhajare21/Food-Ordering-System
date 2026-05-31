import { Avatar, Badge, Box, IconButton } from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import { pink } from "@mui/material/colors";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Navbar.css";

const Navbar = () => {
  const auth = useSelector((state) => state.auth);
  const cart = useSelector((state) => state.cart);
  const navigate = useNavigate();

  const getInitial = () => {
    if (auth?.user?.fullName) return auth.user.fullName[0].toUpperCase();
    if (auth?.user?.email) return auth.user.email[0].toUpperCase();
    return null;
  };

  const handleAvatarClick = () => {
    const role = auth?.user?.role;
    console.log("Role:", role);

    if (!role) {
      navigate("/account/login");
      return;
    }

    switch (role.toUpperCase()) {
      case "ROLE_CUSTOMER":
      case "ROLE_RESTAURANT_OWNER":
      case "ROLE_OWNER":
        navigate("/my-profile");
        break;
      default:
        navigate("/account/login");
        break;
    }
  };

  return (
    <Box className="w-full sticky top-0 left-0 z-50 py-[.8rem] bg-[#e91e63] flex justify-between px-6">
      <div className="cursor-pointer flex items-center space-x-4">
        <li
          onClick={() => navigate("/")}
          className="logo font-semibold text-gray-300 text-2xl list-none"
        >
          GoFood
        </li>
      </div>

      <div className="flex items-center space-x-6">
        <IconButton>
          <SearchIcon sx={{ fontSize: "1.5rem", color: "white" }} />
        </IconButton>

        {auth?.user ? (
          <Avatar
            onClick={handleAvatarClick}
            sx={{ bgcolor: "white", color: pink.A400, cursor: "pointer" }}
          >
            {getInitial()}
          </Avatar>
        ) : (
          <IconButton onClick={() => navigate("/account/login")}>
            <PersonIcon sx={{ color: "white" }} />
          </IconButton>
        )}

        <IconButton onClick={() => navigate("/cart")}>
          <Badge
            color="error"
            badgeContent={cart?.cartItems?.length || 0}
          >
            <ShoppingCartIcon sx={{ color: "white" }} />
          </Badge>
        </IconButton>
      </div>
    </Box>
  );
};

export default Navbar;
