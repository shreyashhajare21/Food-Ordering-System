import { Chip, IconButton, Button } from "@mui/material";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeCartItem,
  updateCartItem,
  addItemToCart,
} from "../State/Cart/Action";

const CartItem = ({ item }) => {
  const { auth } = useSelector((store) => store);
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");

  const [lastRemoved, setLastRemoved] = useState(null);

  const handleUpdateCartItem = (value) => {
    if (value === -1 && item.quantity === 1) {
      const confirmDelete = window.confirm("Remove item from cart?");
      if (confirmDelete) {
        handleRemoveCartItem();
      }
      return;
    }

    const data = {
      cartItemId: item.id,
      quantity: item.quantity + value,
    };

    dispatch(
      updateCartItem({
        data,
        jwt: auth.jwt || jwt,
      }),
    );
  };

  const handleRemoveCartItem = () => {
    setLastRemoved(item);

    dispatch(
      removeCartItem({
        cartItemId: item.id,
        jwt: auth.jwt || jwt,
      }),
    );
  };

  const handleUndo = () => {
    if (!lastRemoved) return;

    dispatch(
      addItemToCart({
        token: auth.jwt || jwt,
        cartItem: {
          foodId: lastRemoved.food.id,
          quantity: 1,
          ingredients: lastRemoved.ingredients,
        },
      }),
    );

    setLastRemoved(null);
  };

  return (
    <div className="px-5">
      <div className="lg:flex items-center lg:space-x-5">
        <div>
          <img
            className="w-[5rem] h-[5rem] object-cover"
            src={
              item?.food?.images?.[0] ||
              item?.food?.image ||
              "https://via.placeholder.com/80"
            }
            alt="food"
          />
        </div>

        <div className="flex items-center justify-between lg:w-[70%]">
          <div className="space-y-1 lg:space-y-3 w-full">
            <p>{item?.food?.name}</p>

            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-1">
                <IconButton onClick={() => handleUpdateCartItem(-1)}>
                  <RemoveCircleOutlineIcon />
                </IconButton>

                <div className="w-5 h-5 text-xs flex items-center justify-center">
                  {item?.quantity}
                </div>

                <IconButton onClick={() => handleUpdateCartItem(1)}>
                  <AddCircleOutlineIcon />
                </IconButton>
              </div>
            </div>
          </div>

          <p>₹{item?.totalPrice || item?.food?.price * item?.quantity}</p>
        </div>
      </div>

      <div className="pt-3 space-x-2">
        {item?.ingredients?.map((ingredient, index) => (
          <Chip key={index} label={ingredient} />
        ))}
      </div>

      {lastRemoved && (
        <div className="mt-3">
          <Button variant="outlined" color="error" onClick={handleUndo}>
            Undo Remove
          </Button>
        </div>
      )}
    </div>
  );
};

export default CartItem;
