package com.shreyash.GoFood.controller;

import com.shreyash.GoFood.model.Food;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.request.CreateFoodRequest;
import com.shreyash.GoFood.service.FoodService;
import com.shreyash.GoFood.service.RestaurantService;
import com.shreyash.GoFood.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food")
public class FoodController {

    @Autowired
    private FoodService foodService;

    @Autowired
    private UserService userService;

    @Autowired
    private RestaurantService restaurantService;

    @GetMapping("/search")
    public ResponseEntity<List<Food>> createFood(@RequestParam String name, @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        List<Food>  foods= foodService.searchFood(name);
        return new ResponseEntity<>(foods, HttpStatus.CREATED);
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<Food>> getRestaurantFood(
            @RequestParam(required = false) Boolean vegetarian,
            @RequestParam(required = false) Boolean seasonal,
            @RequestParam(required = false) Boolean nonVeg,
            @RequestParam(required = false) String food_category,
            @PathVariable Long restaurantId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        List<Food> foods = foodService.getRestaurantsFood(
                restaurantId,
                vegetarian,
                nonVeg,
                seasonal,
                food_category
        );

        return new ResponseEntity<>(foods, HttpStatus.OK);
    }

}
