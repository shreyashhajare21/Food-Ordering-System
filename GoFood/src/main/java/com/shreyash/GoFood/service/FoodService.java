package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Food;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.request.CreateFoodRequest;
import com.shreyash.GoFood.model.Category;

import java.util.List;

public interface FoodService {

    public Food createFood(CreateFoodRequest req, Category category, Restaurant restaurant);

    void deleteFood(Long foodId) throws Exception;

    public List<Food> getRestaurantsFood(Long restaurantId,boolean isVegetarian,boolean isNonVeg, boolean isSeasonal,String foodCategory) throws Exception;

    public List<Food> searchFood(String keyword);

    public Food findFoodById(Long foodId) throws Exception;

     public Food updateFood(Long foodId, CreateFoodRequest updatedFood) throws Exception;

    Food updateAvailabilityStatus(Long foodId) throws Exception;


}
