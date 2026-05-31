import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { categorisedIngredients } from "../Util/CategorisedIngredients";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../State/Cart/Action";

const demo = [
  {
    category: "Nuts & seeds",
    ingrediants: ["Cashews"],
  },
  {
    category: "Protein",
    ingrediants: ["Ground beef", "Bacon strips"],
  },
];

const MenuCard = ({ item }) => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const dispatch = useDispatch();
  const handleCheckboxChange = (itemName) => {
    console.log("value ", itemName);
    if (selectedIngredients.includes(itemName)) {
      setSelectedIngredients(
        selectedIngredients.filter((item) => item !== itemName),
      );
    } else {
      setSelectedIngredients([...selectedIngredients, itemName]);
    }
  };

  const handleAddItemToCart = (e) => {
    e.preventDefault();
    const reqData = {
      token: localStorage.getItem("jwt"),
      cartItem: {
        foodId: item.id,
        quantity: 1,
        ingredients: selectedIngredients,
      },
    };
    dispatch(addItemToCart(reqData));
    console.log("req data", reqData);
  };

  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography component="div">
          <div className="lg:flex items-center justify-center">
            <div className="lg:flex items-center lg:gap-5">
              <img
                className="w-[7rem] h-[7rem] object-cover"
                src={item.images?.[0]}
                alt=""
              />
            </div>

            <div className="space-y-1 lg:space-y-5 lg:max-w-2xl">
              <p className="font-semibold text-xl">{item.name}</p>
              <p>{item.price}</p>
              <p className="text-gray-400">{item.description}</p>
            </div>
          </div>
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Typography component="div">
          <form onSubmit={handleAddItemToCart}>
            <div className="flex gap-5 flex-wrap">
              {Object.keys(categorisedIngredients(item.ingredients)).map(
                (category) => (
                  <div key={category}>
                    <p className="font-semibold">{category}</p>

                    <FormGroup>
                      {categorisedIngredients(item.ingredients)[category].map(
                        (ing) => (
                          <FormControlLabel
                            key={ing.id}
                            control={
                              <Checkbox
                                onChange={() => handleCheckboxChange(ing.name)}
                              />
                            }
                            label={ing.name}
                          />
                        ),
                      )}
                    </FormGroup>
                  </div>
                ),
              )}
            </div>

            <div className="pt-5">
              <Button variant="contained" type="submit">
                {true ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>
          </form>
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
};

export default MenuCard;
