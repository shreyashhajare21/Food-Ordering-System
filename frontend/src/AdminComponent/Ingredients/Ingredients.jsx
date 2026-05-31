import { Grid } from "@mui/material";
import React from "react";
import IngredientsTable from "./IngrdientsTable";
import IngredientsCategoryTable from "./IngredientsCategoryTable";

const Ingredients = () => {
  return (
    <div >
      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <IngredientsTable />
        </Grid>

        <Grid item xs={12} md={4}>
          <IngredientsCategoryTable />
        </Grid>
      </Grid>
    </div>
  );
};

export default Ingredients;