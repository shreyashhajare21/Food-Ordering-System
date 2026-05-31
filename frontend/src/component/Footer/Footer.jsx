import React from "react";
import { Box, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import FavoriteIcon from "@mui/icons-material/Favorite";

const Footer = () => {
  return (
    <Box
      className="w-full mt-10 py-8 px-6 text-center"
      sx={{
        background: "linear-gradient(90deg, #e91e63)",
        color: "white",
      }}
    >
      <h2 className="text-2xl font-bold tracking-wide mb-2">GoFood</h2>

      <p className="text-sm mb-4">Taste. Tradition. Delivered.</p>

      <div className="flex justify-center space-x-4 mb-4">
        <IconButton
          href="https://github.com/shreyashhajare21"
          target="_blank"
          sx={{ color: "white" }}
        >
          <GitHubIcon />
        </IconButton>

        <IconButton
          href="https://www.linkedin.com/in/shreyash-hajare-a50507384/"
          target="_blank"
          sx={{ color: "white" }}
        >
          <LinkedInIcon />
        </IconButton>

        <IconButton
          href="mailto:shreyashhajare353@gmail.com"
          sx={{ color: "white" }}
        >
          <EmailIcon />
        </IconButton>
      </div>

      <p className="text-xs opacity-90">
        Built with <FavoriteIcon sx={{ color: "#00FFAB", fontSize: "1rem" }} />{" "}
        using React, Spring Boot & REST APIs
      </p>

      <p className="text-xs mt-3 opacity-80">
        © {new Date().getFullYear()} All rights are reserved by Shreyash Hajare
      </p>
    </Box>
  );
};

export default Footer;
