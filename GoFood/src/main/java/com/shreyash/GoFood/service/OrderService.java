package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Order;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.request.OrderRequest;
import lombok.Data;

import java.util.List;


public interface OrderService {

    public Order createOrder(OrderRequest order, User user) throws Exception;

    public Order updateOrder(Long orderId,String orderStatus)throws Exception;

    public void cancleOrder(Long orderId)throws Exception;

    public List<Order> getUserOrders(Long UserId) throws Exception;

    public List<Order> getRestaurantOrders(Long restaurantId,String orderStatus) throws Exception;

    public Order findOrderById(Long orderId) throws Exception;
}
