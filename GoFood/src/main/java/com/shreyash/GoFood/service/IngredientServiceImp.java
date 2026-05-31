package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.IngredientCategory;
import com.shreyash.GoFood.model.IngredientsItem;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.repository.IngredientCategoryRepository;
import com.shreyash.GoFood.repository.IngredientItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class IngredientServiceImp implements IngredientsService {

    @Autowired
    private IngredientItemRepository ingredientItemRepository;

    @Autowired
    private IngredientCategoryRepository ingredientCategoryRepository;

    @Autowired
    private RestaurantService restaurantService;

    // Create Category
    @Override
    public IngredientCategory createIngredientCategory(String name, Long restaurantId) throws Exception {

        Restaurant restaurant = restaurantService.findRestaurantById(restaurantId);

        IngredientCategory category = new IngredientCategory();
        category.setName(name);
        category.setRestaurant(restaurant);

        return ingredientCategoryRepository.save(category);
    }

    // Find Category
    @Override
    public IngredientCategory findCategoryById(Long id) throws Exception {
        return ingredientCategoryRepository.findById(id)
                .orElseThrow(() -> new Exception("Ingredient category not found with id: " + id));
    }

    // Get Categories by Restaurant
    @Override
    public List<IngredientCategory> findIngredientCategoryByRestaurantId(Long restaurantId) throws Exception {
        restaurantService.findRestaurantById(restaurantId);
        return ingredientCategoryRepository.findByRestaurantId(restaurantId);
    }

    // Create Ingredient Item
    @Override
    @Transactional
    public IngredientsItem createIngredientsItem(Long restaurantId, String name, Long categoryId) throws Exception {

        Restaurant restaurant = restaurantService.findRestaurantById(restaurantId);
        IngredientCategory category = findCategoryById(categoryId);

        // IMPORTANT VALIDATION
        if (!category.getRestaurant().getId().equals(restaurantId)) {
            throw new Exception("Category does not belong to this restaurant");
        }

        IngredientsItem item = new IngredientsItem();
        item.setName(name);
        item.setCategory(category);
        item.setRestaurant(restaurant);
        item.setInStock(true);

        return ingredientItemRepository.save(item);
    }

    // Get all ingredients of restaurant
    @Override
    public List<IngredientsItem> findRestaurantIngredients(Long restaurantId) throws Exception {
        restaurantService.findRestaurantById(restaurantId);
        return ingredientItemRepository.findByRestaurantId(restaurantId);
    }

    // Update stock
    @Override
    public IngredientsItem updateStock(Long id, boolean inStock) throws Exception {

        IngredientsItem item = ingredientItemRepository.findById(id)
                .orElseThrow(() -> new Exception("Ingredient item not found with id: " + id));

        item.setInStock(inStock);
        return ingredientItemRepository.save(item);
    }
}
