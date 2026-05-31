package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.IngredientsItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IngredientItemRepository extends JpaRepository<IngredientsItem, Long> {


    List<IngredientsItem> findByCategoryId(Long categoryId);

    List<IngredientsItem> findByRestaurantId(Long restaurantId);

}
