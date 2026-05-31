import React from "react";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { green } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";
import { Button, Card } from "@mui/material";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  return (
    <Card className="min-h-screen px-5 flex items-center justify-center bg-black">
      <div className="flex flex-col items-center justify-center w-full">
        <div className="box w-full lg:w-1/4 flex flex-col items-center text-center rounded-md bg-gray-900 p-10">
          <TaskAltIcon sx={{ fontSize: "5rem", color: green[500] }} />
          <h1 className="py-5 text-2xl font-semibold text-white">
            Order Success!
          </h1>
          <p className="text-gray-400">
            Thank you for choosing our restaurant! We appreciate your order
          </p>
          <p className="py-4 text-gray-300 text-lg">
            Have A Greate Day!
          </p>
          <Button
            onClick={() => navigate("/")}
            variant="contained"
            className="py-5"
            sx={{ margin: "1rem 0rem" }}
          >
            GO TO HOME
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PaymentSuccess;