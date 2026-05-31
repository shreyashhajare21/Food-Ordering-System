package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Category;
import com.shreyash.GoFood.model.Food;
import com.shreyash.GoFood.model.IngredientsItem;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.repository.FoodRepository;
import com.shreyash.GoFood.repository.IngredientItemRepository;
import com.shreyash.GoFood.request.CreateFoodRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FoodServiceImp implements FoodService {

    @Autowired
    private IngredientItemRepository ingredientItemRepository;

    @Autowired
    private FoodRepository foodRepository;

    @Override
    public Food createFood(CreateFoodRequest req, Category category, Restaurant restaurant) {
        Food food = new Food();
        food.setFoodCategory(category);
        food.setRestaurant(restaurant);
        food.setDescription(req.getDescription());
        food.setImages(req.getImages());
        food.setCreationDate(new Date());
        food.setVegetarian(true);
        food.setName(req.getName());
        food.setPrice(req.getPrice());
        if (req.getIngredientsItems() != null && !req.getIngredientsItems().isEmpty()) {
            List<IngredientsItem> managedIngredients = req.getIngredientsItems()
                    .stream()
                    .map(item -> ingredientItemRepository.findById(item.getId())
                            .orElseThrow(() -> new RuntimeException("Ingredient not found with id: " + item.getId())))
                    .collect(Collectors.toList());
            food.setIngredients(managedIngredients);
        }
        food.setSeasonal(req.isSeasonal());
        food.setVegetarian(req.isVegetarian());

        Food saveFood = foodRepository.save(food);
        restaurant.getFoods().add(saveFood);
        return saveFood;
    }

    @Override
    public void deleteFood(Long foodId) throws Exception {

        Food food = findFoodById(foodId);
        food.setRestaurant(null);
        foodRepository.save(food);

    }

    @Override
    public List<Food> getRestaurantsFood(Long restaurantId, boolean isVegetarian, boolean isNonVeg, boolean isSeasonal, String foodCategory) throws Exception {
        List<Food> foods = foodRepository.findByRestaurantId(restaurantId);
        if(isVegetarian ){
            foods = filterByVegetarian(foods,isVegetarian);
        }

        if(isNonVeg)
        {
            foods = filterByNonVeg(foods,isNonVeg);
        }

        if(isSeasonal)
        {
            foods = filterBySeasonal(foods,isSeasonal);
        }

        if(foodCategory != null && !foodCategory.isEmpty())
        {
            foods = filterByFoodCategory(foods,foodCategory);
        }

        return foods;
    }

    private List<Food> filterByFoodCategory(List<Food> foods, String foodCategory) {
        return foods.stream()
                .filter(food -> {
                    if (food.getFoodCategory() != null) {
                        return food.getFoodCategory().getName().equals(foodCategory);
                    }
                    return false;
                })
                .collect(Collectors.toList());
    }


    private List<Food> filterBySeasonal(List<Food> foods, boolean isSeasonal) {
        return foods.stream().filter(food -> food.isSeasonal() == isSeasonal).collect(Collectors.toList());
    }

    private List<Food> filterByNonVeg(List<Food> foods, boolean isNonVeg) {
        return foods.stream().filter(food -> food.isVegetarian() == false).collect(Collectors.toList());
    }

    private List<Food> filterByVegetarian(List<Food> foods, boolean isVegetarian) {
        return foods.stream().filter(food -> food.isVegetarian() == isVegetarian).collect(Collectors.toList());
    }

    @Override
    public List<Food> searchFood(String keyword) {
        return foodRepository.searchFood(keyword);
    }

    @Override
    public Food findFoodById(Long foodId) throws Exception {
        Optional<Food> opt = foodRepository.findById(foodId);
        if (opt.isEmpty()) {
            throw new Exception("Food not found with id: " + foodId);
        }
        return opt.get();
    }

    @Override
    public Food updateFood(Long foodId, CreateFoodRequest updatedFood) throws Exception {

        Food food = findFoodById(foodId);
        food.setAvailable(!food.isAvailable());
        return foodRepository.save(food);
    }

    @Override
    public Food updateAvailabilityStatus(Long foodId) throws Exception {
        Food food = findFoodById(foodId);
        food.setAvailable(!food.isAvailable());
        return foodRepository.save(food);
    }

}
