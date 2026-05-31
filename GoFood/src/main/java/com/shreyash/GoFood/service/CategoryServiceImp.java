package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Category;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoryServiceImp implements CategoryService{

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private RestaurantService restaurantService;

    @Override
    public Category createCategory(String name, Long userId) throws Exception {

        Restaurant restaurant = restaurantService.findRestaurantById(userId);
        Category category= new Category();
        category.setName(name);
        category.setRestaurant(restaurant);
        return categoryRepository.save(category);
    }

    @Override
    public List<Category> findCategoryByRestaurantId(Long restaurantId) throws Exception {
        restaurantService.findRestaurantById(restaurantId);
        return categoryRepository.findByRestaurant_Id(restaurantId);
    }

    @Override
    public Category findCategoryById(Long id) throws Exception {
        Optional<Category> opt = categoryRepository.findById(id);
        if(opt.isEmpty()){
            throw new Exception("Category not found with id: "+id);
        }
        return opt.get();
    }
}
