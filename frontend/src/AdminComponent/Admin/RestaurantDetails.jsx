import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
} from "@mui/material";
import React, { useState } from "react";
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';

const RestaurantDetails = () => {
  const [isOpen, setIsOpen] = useState(true);

  const handleRestaurantStatus = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Box sx={{ width: "100%", px: { xs: 2, lg: 5 } }}>
      <div className="py-5 flex flex-col lg:flex-row justify-between items-center gap-5">
        <h1 className="text-2xl lg:text-5xl text-center font-bold">
          Indian Fast Food
        </h1>

        <Button
          color={isOpen ? "primary" : "error"}
          variant="contained"
          onClick={handleRestaurantStatus}
          size="large"
        >
          {isOpen ? "Close" : "Open"}
        </Button>
      </div>

      <Card sx={{ width: "100%", mb: 2 }}>
        <CardHeader title="Restaurant" />
        <CardContent>
          <div className="space-y-4 text-gray-200">
            <div className="flex">
              <p className="w-48">Owner</p>
              <p className="text-gray-400">
                <span className="pr-5">- </span>Code with Zosh
              </p>
            </div>

            <div className="flex">
              <p className="w-48">Restaurant Name</p>
              <p className="text-gray-400">
                <span className="pr-5">- </span>Indian Fast Food
              </p>
            </div>

            <div className="flex">
              <p className="w-48">Cuisine Type</p>
              <p className="text-gray-400">
                <span className="pr-5">- </span>Indian
              </p>
            </div>

            <div className="flex">
              <p className="w-48">Opening Hours</p>
              <p className="text-gray-400">
                <span className="pr-5">- </span>10:00 AM - 10:00 PM
              </p>
            </div>
          </div>

          <div className="flex pt-5">
            <p className="w-48">Status</p>
            <p className="text-gray-400">
              <span className="pr-5">- </span>
              {isOpen ? (
                <span className="px-5 py-2 rounded-full bg-green-400 text-gray-950">
                  Open
                </span>
              ) : (
                <span className="px-5 py-2 rounded-full bg-red-400 text-gray-50">
                  Closed
                </span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        <Grid item xs={12} lg={6}>
          <Card sx={{ width: "100%" }}>
            <CardHeader title="Address" />
            <CardContent>
              <div className="space-y-4 text-gray-200">
                <div className="flex">
                  <p className="w-48">Country</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>India
                  </p>
                </div>

                <div className="flex">
                  <p className="w-48">City</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>Pune
                  </p>
                </div>

                <div className="flex">
                  <p className="w-48">Postal Code</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>413201
                  </p>
                </div>

                <div className="flex">
                  <p className="w-48">Street Address</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>Pune, Maharashtra
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card sx={{ width: "100%" }}>
            <CardHeader title="Contact" />
            <CardContent>
                <div className="space-y-4 text-gray-200">
                <div className="flex">
                  <p className="w-48">Email</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>restaurant@email.com
                  </p>
                </div>
                <div className="flex">
                  <p className="w-48">Phone</p>
                  <p className="text-gray-400">
                    <span className="pr-5">- </span>+91 9876543210
                  </p>
                </div>


                <div className="flex">
                  <p className="w-48">Social</p>
                  <div className="flex text-gray-500 items-center pb-3 gap-2">
                    <span className="pr-5">-</span>
                    <a href="/">
                    <InstagramIcon sx={{fontSize:"3rem"}}/></a>

                    <a href="/">
                    <TwitterIcon sx={{fontSize:"3rem"}}/></a>

                    <a href="/">
                    <LinkedInIcon sx={{fontSize:"3rem"}}/></a>

                    <a href="/">
                    <FacebookIcon sx={{fontSize:"3rem"}}/></a>

                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RestaurantDetails;
