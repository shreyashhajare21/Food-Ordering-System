package com.shreyash.GoFood.controller;

import com.shreyash.GoFood.model.IngredientCategory;
import com.shreyash.GoFood.model.IngredientsItem;
import com.shreyash.GoFood.request.IngredientCategoryRequest;
import com.shreyash.GoFood.request.IngredientRequest;
import com.shreyash.GoFood.service.IngredientsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/ingredients")
public class IngredientController {

    @Autowired
    private IngredientsService ingredientsService;

    // Create category
    @PostMapping("/category")
    public ResponseEntity<IngredientCategory> createIngredientCategory(@RequestBody IngredientCategoryRequest req) throws Exception {

        IngredientCategory category =
                ingredientsService.createIngredientCategory(req.getName(), req.getRestaurantId());

        return new ResponseEntity<>(category, HttpStatus.CREATED);
    }

    // Create ingredient
    @PostMapping
    public ResponseEntity<IngredientsItem> createIngredientItem(@RequestBody IngredientRequest req) throws Exception {

        IngredientsItem item = ingredientsService.createIngredientsItem(
                req.getRestaurantId(),
                req.getName(),
                req.getCategoryId()
        );

        return new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    // Update stock
    @PutMapping("/{id}/stock")
    public ResponseEntity<IngredientsItem> updateIngredientStock(
            @PathVariable Long id,
            @RequestParam boolean inStock) throws Exception {

        IngredientsItem item = ingredientsService.updateStock(id, inStock);
        return new ResponseEntity<>(item, HttpStatus.OK);
    }

    // Get ingredients
    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<IngredientsItem>> getRestaurantIngredients(
            @PathVariable Long restaurantId) throws Exception {

        return new ResponseEntity<>(
                ingredientsService.findRestaurantIngredients(restaurantId),
                HttpStatus.OK
        );
    }

    // Get categories
    @GetMapping("/restaurant/{restaurantId}/category")
    public ResponseEntity<List<IngredientCategory>> getRestaurantIngredientsCategory(
            @PathVariable Long restaurantId) throws Exception {

        return new ResponseEntity<>(
                ingredientsService.findIngredientCategoryByRestaurantId(restaurantId),
                HttpStatus.OK
        );
    }
}
