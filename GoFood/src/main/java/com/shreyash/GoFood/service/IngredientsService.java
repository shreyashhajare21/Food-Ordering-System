package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.IngredientCategory;
import com.shreyash.GoFood.model.IngredientsItem;

import java.util.List;

public interface IngredientsService {

    IngredientCategory createIngredientCategory(String name, Long restaurantId) throws Exception;

    IngredientCategory findCategoryById(Long id) throws Exception;

    List<IngredientCategory> findIngredientCategoryByRestaurantId(Long restaurantId) throws Exception;

    IngredientsItem createIngredientsItem(Long restaurantId, String name, Long categoryId) throws Exception;

    List<IngredientsItem> findRestaurantIngredients(Long restaurantId) throws Exception;

    IngredientsItem updateStock(Long id, boolean inStock) throws Exception;
}
