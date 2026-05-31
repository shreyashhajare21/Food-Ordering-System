import React, { useEffect, useState } from "react";
import {
  Grid,
  Divider,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MenueCard from "./MenueCard";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getRestaurantById,
  getRestaurantsCategory,
} from "../State/Restaurant/Action";
import { getMenuItemsByRestaurantId } from "../State/Menu/Action";

const foodTypes = [
  { label: "All", value: "all" },
  { label: "Vegitrian Only", value: "Vegitarian" },
  { label: "Non Vegitrian", value: "Non-Veg" },
  { label: "Seasonal", value: "seasonal" },
];

// const menue = [1, 1, 1, 1, 1, 1];

const RestaurantDetails = () => {
  const [foodType, setFoodType] = useState("all");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");
  const restaurantState = useSelector((store) => store.restaurant);
  const menu = useSelector((store) => store.menu.menuItems);
  const [selectedCategory, setSelectedCategory] = useState("");

  const { id, city } = useParams();

  const handleFilter = (e) => {
    setFoodType(e.target.value);
  };

  const handleFilterCategory = (e) => {
    setSelectedCategory(e.target.value);
  };

  const restaurantData = restaurantState.restaurant;
  const restaurantCategories = restaurantState.restaurantCategories || [];

  console.log("restaurant", restaurantData);

  useEffect(() => {
    if (id && jwt) {
      dispatch(getRestaurantById({ jwt, id }));
      dispatch(getRestaurantsCategory({ jwt, id }));
    }
  }, [id, jwt, dispatch]);

  useEffect(() => {
    if (id && jwt) {
      let vegetarian = false;
      let nonVeg = false;
      let seasonal = false;

      if (foodType === "Vegitarian") {
        vegetarian = true;
      }

      if (foodType === "Non-Veg") {
        nonVeg = true;
      }

      if (foodType === "seasonal") {
        seasonal = true;
      }

      dispatch(
        getMenuItemsByRestaurantId({
          jwt,
          restaurantId: id,
          vegetarian,
          nonVeg,
          seasonal,
          foodCategory: selectedCategory,
        }),
      );
    }
  }, [foodType, selectedCategory, id, jwt, dispatch]);

  if (!id) return <div>Restaurant not found</div>;

  return (
    <div className="px-5 lg:px-20">
      <section>
        <h3 className="text-gray-500 py-2 mt-10">
          Home / India / Indian Fast Food
        </h3>

        <div>
          <Grid container spacing={2}>
            <Grid size={12}>
              <img
                className="w-full h-[40vh] object-cover rounded-md"
                src={restaurantData?.images?.[0]}
                alt=""
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <img
                className="w-full h-[40vh] object-cover rounded-md"
                src={restaurantData?.images?.[1]}
                alt=""
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <img
                className="w-full h-[40vh] object-cover rounded-md"
                src="https://media.istockphoto.com/id/939051976/photo/view-of-stylish-empty-cafe-with-arranged-tables-and-chairs-for-visitors.jpg?s=612x612&w=0&k=20&c=kYVpfEGV-Cm6BWZkzhnA_TDHNDcpdEEswoJtH5fDXzw="
                alt=""
              />
            </Grid>
          </Grid>
        </div>

        <div className="pt-3 pt-b">
          <h1 className="text-4xl font-semibold">{restaurantData?.name}</h1>
          <p className="text-gray-500 mt-1">{restaurantData?.description}</p>
          <div className="space-y-3 mt-3">
            <p className="text-gray-500 flex items-center gap-3">
              <LocationPinIcon />
              <span>Mumbai, Maharashtra</span>
            </p>

            <p className="text-gray-500 flex items-center gap-3">
              <CalendarMonthIcon />
              <span>Mon-Sun: 9.00 AM - 9.00 PM (Today)</span>
            </p>
          </div>
        </div>
      </section>
      <Divider />
      <section className="pt-[2rem] lg:flex relative">
        <div className="space-y-10 lg:w-[20%] filter">
          <div className="box space-y-5 lg:sticky top-28">
            <div>
              <Typography variant="h5" sx={{ paddingBottom: "1rem" }}>
                Food Type
              </Typography>
              <FormControl className="py-10 space-y-5" component={"fieldset"}>
                <RadioGroup
                  onChange={handleFilter}
                  name="food_category"
                  value={foodType}
                >
                  {foodTypes.map((item) => (
                    <FormControlLabel
                      key={item.value}
                      value={item.value}
                      control={<Radio />}
                      label={item.label}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </div>
            <Divider />
            <div>
              <Typography variant="h5" sx={{ paddingBottom: "1rem" }}>
                Food Category
              </Typography>
              <FormControl className="py-10 space-y-5" component={"fieldset"}>
                <RadioGroup
                  onChange={handleFilterCategory}
                  name="food_category"
                  value={selectedCategory}
                >
                  {restaurantCategories.map((item) => (
                    <FormControlLabel
                      key={item.id || item.name}
                      value={item.name || item}
                      control={<Radio />}
                      label={item.name || item}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:w-[80%] lg:pl-10">
          {menu?.length ? (
            menu.map((item) => <MenueCard key={item.id} item={item} />)
          ) : (
            <p className="text-gray-500 text-lg">No food available</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default RestaurantDetails;
