package com.shreyash.GoFood.service;

import com.shreyash.GoFood.RestaurantDto.RestaurantDto;
import com.shreyash.GoFood.model.Restaurant;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.request.CreateRestaurantRequest;

import java.util.List;

public interface RestaurantService {

    Restaurant createRestaurant(CreateRestaurantRequest createRestaurantRequest, User user);

    Restaurant updateRestaurant(long restaurantId, CreateRestaurantRequest updatedRestaurant) throws Exception;

    void deleteRestaurant(long restaurantId) throws Exception;

    List<Restaurant> getAllRestaurants();

    List<Restaurant> searchRestaurant(String keyword);

    Restaurant findRestaurantById(long id) throws Exception;

    Restaurant getRestaurantByUserId(Long userId) throws Exception;

    Restaurant updateRestaurantStatus(Long id) throws Exception;

    RestaurantDto addToFavorites(long restaurantId, User user) throws Exception;

    default List<RestaurantDto> convertToDtoList(List<Restaurant> restaurants) {
        return restaurants.stream()
                .map(r -> new RestaurantDto(
                        r.getId(),
                        r.getName(),
                        r.getDescription(),
                        r.getImages()
                ))
                .toList();
    }
}
