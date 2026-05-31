package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;

import java.util.List;

public interface RestaurantRepository extends JpaRepository<Restaurant,Long> {

    @Query("SELECT r FROM Restaurant r WHERE lower(r.name) Like lower(concat('%', :query, '%')) OR lower(r.cuisineType) Like lower(concat('%', :query, '%')) ")
    List<Restaurant> findBySearchQuery(String query);

    Restaurant findByOwnerId(Long ownerId);

}
