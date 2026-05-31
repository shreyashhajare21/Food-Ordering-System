import React, { useState } from "react";
import {
  Card,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import OrderTable from "./OrderTable";

const Orders = () => {
  const [filterValue, setFilterValue] = useState("ALL");

  const handleFilter = (e) => {
    setFilterValue(e.target.value);
  };

  return (
    <div className="p-5">
      <Card className="p-5">
        <Typography variant="h5" sx={{ paddingBottom: "1rem" }}>
          Order Status
        </Typography>

        <FormControl>
          <RadioGroup row value={filterValue} onChange={handleFilter}>
            <FormControlLabel
              value="PENDING"
              control={<Radio />}
              label="Pending"
              sx={{ color: "gray" }}
            />
            <FormControlLabel
              value="COMPLETED"
              control={<Radio />}
              label="Completed"
              sx={{ color: "gray" }}
            />
            <FormControlLabel
              value="ALL"
              control={<Radio />}
              label="All"
              sx={{ color: "gray" }}
            />
          </RadioGroup>
        </FormControl>
      </Card>
      <OrderTable/>
    </div>
  );
};

export default Orders;