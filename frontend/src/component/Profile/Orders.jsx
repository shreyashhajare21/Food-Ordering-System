import React, { useEffect } from "react";
import OrderCard from "./OrderCard";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUsersOrders } from "../State/Order/Action";

const Orders = () => {
  const auth = useSelector((state) => state.auth);
  const cart = useSelector((state) => state.cart);
  const order = useSelector((state) => state.order);
  const jwt = localStorage.getItem("jwt");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(getUsersOrders(jwt));
  }, [jwt]);
  return (
    <div className="flex items-center flex-col">
      <h1 className="text-xl text-center py-7 font-semibold">My orders</h1>
      <div className="space-y-5 w-[60%] lg:w-1/2">
        {order.orders?.map((order) =>
          order.items?.map((item) => (
            <OrderCard key={item.id} order={order} item={item} />
          )),
        )}
      </div>
    </div>
  );
};

export default Orders;
