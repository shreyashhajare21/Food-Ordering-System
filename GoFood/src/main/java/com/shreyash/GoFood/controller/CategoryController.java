package com.shreyash.GoFood.controller;

import com.shreyash.GoFood.model.Category;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.service.CategoryService;
import com.shreyash.GoFood.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private UserService userService;

    @PostMapping("/categories")
    public ResponseEntity<Category> createCategory(@RequestBody Category category,
                                                   @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        // Use restaurantId from JSON
        Category createdCategory = categoryService.createCategory(category.getName(), category.getRestaurantId());
        return new ResponseEntity<>(createdCategory, HttpStatus.CREATED);
    }

    @GetMapping("/restaurants/{restaurantId}/categories")
    public ResponseEntity<List<Category>> getRestaurantCategories(@PathVariable Long restaurantId) throws Exception {
        List<Category> categories = categoryService.findCategoryByRestaurantId(restaurantId);
        return new ResponseEntity<>(categories, HttpStatus.OK);
    }
}